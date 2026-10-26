import { createTool } from "@mastra/core/tools";
import { google } from "@ai-sdk/google";
import { embed } from "ai";
import { z } from "zod";
import { prisma } from "../../utils/db";

type RetrievedChunk = {
  content: string;
  filename: string;
  metadata: {
    page: number;
    chunkIndex: number;
  } | null;
};

const retrieveDocuments = createTool({
  id: "retrieve-documents",
  description:
    "Search the authenticated user's uploaded documents using semantic vector similarity search. Use this tool whenever the user asks questions about their uploaded documents or requests information contained within them.",
  inputSchema: z.object({
    // userId: z.number(),
    question: z.string(),
  }),

  outputSchema: z.object({
    context: z.string(),
  }),

  execute: async ({ question }, { requestContext }) => {
    const userId = requestContext?.get("userId");
    if (!userId) {
      throw new Error("User ID not found");
    }

    const { embedding } = await embed({
      model: google.embedding("gemini-embedding-001"),
      value: question,
      providerOptions: {
        google: {
          outputDimensionality: 768,
        },
      },
    });

    const chunks = await prisma.$queryRaw<RetrievedChunk[]>`
      SELECT
          dc.content,
          dc.metadata,
          f.filename
      FROM document_chunks dc
      INNER JOIN files f
          ON f.id = dc.file_id
      WHERE
          f.user_id = ${userId}
      ORDER BY
          dc.embedding <=> ${JSON.stringify(embedding)}::vector
      LIMIT 10
    `;

    if (chunks.length === 0) {
      return {
        context: "",
      };
    }
    const context = chunks
      .map(
        (chunk, index) => `
Document ${index + 1}

Filename: ${chunk.filename}
Page: ${chunk.metadata?.page ?? "-"}
Chunk: ${chunk.metadata?.chunkIndex ?? "-"}
${chunk.content}
`,
      )
      .join("\n\n========================================\n\n");

    return {
      context,
    };
  },
});

export { retrieveDocuments };
