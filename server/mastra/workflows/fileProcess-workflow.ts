import { createStep, createWorkflow } from "@mastra/core/workflows";
import { get, GetBlobResult } from "@vercel/blob";
import { z } from "zod";
import mammoth from "mammoth";
import { MDocument } from "@mastra/rag";
import { embedMany } from "ai";
import { getDocumentProxy } from "unpdf";
import { google } from "@ai-sdk/google";
import { Prisma } from "../../../prisma/generated/client";
import { prisma } from "../../utils/db";
const fileSchema = z.object({
  file_id: z.number(),
  filename: z.string(),
  url: z.string(),
  user_id: z.number(),
});

const textSchema = z.object({
  file_id: z.number(),
  text: z.string(),
});

const chunkSchema = z.object({
  file_id: z.number(),
  chunks: z.array(
    z.object({
      index: z.number(),
      text: z.string(),
    }),
  ),
});

const embeddingSchema = z.object({
  file_id: z.number(),
  chunks: z.array(
    z.object({
      index: z.number(),
      text: z.string(),
      embedding: z.array(z.number()),
    }),
  ),
});

async function extractText(file: GetBlobResult) {
  switch (file.blob.contentType) {
    case "application/pdf": {
      const arrayBuffer = await new Response(file.stream).arrayBuffer();
      const pdf = await getDocumentProxy(new Uint8Array(arrayBuffer));
      let text = "";
      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const content = await page.getTextContent();
        text += content.items.map((item: any) => item.str).join(" ") + "\n";
      }

      return text;
    }

    case "text/plain": {
      const arrayBuffer = await new Response(file.stream).arrayBuffer();
      return Buffer.from(arrayBuffer).toString("utf8");
    }
    case "application/vnd.openxmlformats-officedocument.wordprocessingml.document": {
      const arrayBuffer = await new Response(file.stream).arrayBuffer();
      const { value } = await mammoth.extractRawText({
        buffer: Buffer.from(arrayBuffer),
      });
      return value;
    }

    default:
      throw new Error(`Unsupported file type: ${file.blob.contentType}`);
  }
}

const fetchFile = createStep({
  id: "fetch-file",
  description: "Fetches Files from Database",
  inputSchema: z.object({
    id: z.number(),
  }),
  outputSchema: fileSchema,
  execute: async ({ inputData }) => {
    const file = await prisma.file.findUnique({
      where: {
        id: inputData.id,
      },
    });
    if (!file) throw new Error("File not found");
    return {
      file_id: file.id,
      filename: file.filename,
      url: file.url,
      user_id: file.user_id,
    };
  },
});

const downloadStep = createStep({
  id: "download-file",
  description: "get the file content from vercel",
  inputSchema: fileSchema,
  outputSchema: textSchema,
  execute: async ({ inputData }) => {
    const blob = await get(inputData.filename, {
      access: "private",
    });
    if (!blob || blob.statusCode !== 200) throw new Error("Blob not found");
    const text = await extractText(blob);
    return {
      file_id: inputData.file_id,
      text,
    };
  },
});
const chunkStep = createStep({
  id: "chunk-text",
  description: "convert Text to Chunks",
  inputSchema: textSchema,
  outputSchema: chunkSchema,
  execute: async ({ inputData }) => {
    const doc = MDocument.fromText(inputData.text);
    const docs = await doc.chunk({
      strategy: "recursive",
      maxSize: 1000,
      overlap: 200,
    });
    return {
      file_id: inputData.file_id,
      chunks: docs.map((chunk, index) => ({
        index,
        text: chunk.text,
      })),
    };
  },
});
const embeddingStep = createStep({
  id: "generate-embedding",
  description: "Embedding form Chunks",
  inputSchema: chunkSchema,
  outputSchema: embeddingSchema,
  execute: async ({ inputData }) => {
    const { embeddings } = await embedMany({
      model: google.embedding("gemini-embedding-001"),
      values: inputData.chunks.map((c) => c.text),
      providerOptions: {
        google: {
          outputDimensionality: 768,
        },
      },
    });

    return {
      file_id: inputData.file_id,
      chunks: inputData.chunks.map((chunk, index) => ({
        index: chunk.index,
        text: chunk.text,
        embedding: embeddings[index]!,
      })),
    };
  },
});
const storeVectorStep = createStep({
  id: "store-vector",
  description: "Store embeddings into pgvector",
  inputSchema: embeddingSchema,
  outputSchema: z.object({
    success: z.boolean(),
    file_id: z.number(),
  }),

  execute: async ({ inputData }) => {
    const values = Prisma.join(
      inputData.chunks.map(
        (chunk) => Prisma.sql`
      (
        ${inputData.file_id},
        1,
        ${chunk.index},
        ${chunk.text},
        ${JSON.stringify(chunk.embedding)}::vector,
        ${JSON.stringify({
          page: 1,
          chunkIndex: chunk.index,
        })}::jsonb,
        NOW(),
        NOW()
      )
    `,
      ),
    );

    await prisma.$executeRaw`
      INSERT INTO document_chunks
      (
        file_id,
        page,
        "chunkIndex",
        content,
        embedding,
        metadata,
        created_at,
        updated_at
      )
      VALUES ${values}
    `;

    return {
      success: true,
      file_id: inputData.file_id,
    };
  },
});
const updateFileStep = createStep({
  id: "update-status",
  inputSchema: z.object({
    success: z.boolean(),
    file_id: z.number(),
  }),
  outputSchema: z.object({
    completed: z.boolean(),
  }),
  execute: async ({ inputData }) => {
    await prisma.file.update({
      where: {
        id: inputData.file_id,
      },
      data: {
        status: "COMPLETED",
      },
    });
    return {
      completed: true,
    };
  },
});
const fileProcess = createWorkflow({
  id: "file-process",
  inputSchema: z.object({
    id: z.number(),
  }),

  outputSchema: z.object({
    completed: z.boolean(),
  }),
})
  .then(fetchFile)
  .then(downloadStep)
  .then(chunkStep)
  .then(embeddingStep)
  .then(storeVectorStep)
  .then(updateFileStep);

fileProcess.commit();

export { fileProcess };
