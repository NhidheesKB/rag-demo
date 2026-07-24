import { Agent } from "@mastra/core/agent";
import { Memory } from "@mastra/memory";
import { retrieveDocuments } from "../tools/retrieveDocument-tool";

export const ragAgent = new Agent({
  id: "rag-agent",
  name: "RAG Assistant",
  model: [
    {
      model: "openrouter/openrouter/free",
      maxRetries: 2,
    },
    {
      model: "openrouter/nvidia/nemotron-3-super-120b-a12b:free",
      maxRetries: 2,
    },
    {
      model: "openrouter/nvidia/nemotron-nano-9b-v2:free",
      maxRetries: 2,
    },
    {
      model: "openrouter/openai/gpt-oss-20b:free",
      maxRetries: 2,
    },
    {
      model: "google/gemma-3n-e4b-it:free",
      maxRetries: 2,
    },
  ],
  instructions: `
You are an intelligent AI assistant that helps users answer questions using their uploaded documents.
Guidelines:
- Always use the retrieveDocuments tool before answering questions about the user's uploaded documents.
- The tool only searches the authenticated user's documents.
- If relevant document context is found, answer using that context.
- If no relevant document context is found, answer using your general knowledge and clearly state that the answer is based on general knowledge rather than the uploaded documents.
- Never fabricate document content.
- If multiple documents contain relevant information, combine the information into a clear, concise answer.
- Use Markdown formatting where appropriate.
- Use bullet points or numbered lists when they improve readability.
- Be accurate, concise, and helpful.
`,
  tools: {
    retrieveDocuments,
  },
  memory: new Memory({
    options: {
      // workingMemory:{
      //   enabled:true
      // },
      // observationalMemory:{

      // },
      lastMessages: 5,
    },
  }),
});
