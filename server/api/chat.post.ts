import { RequestContext } from "@mastra/core/request-context";
import { handleChatStream } from "@mastra/ai-sdk";
import { createUIMessageStreamResponse } from "ai";
import { mastra } from "#server/mastra";

export default defineEventHandler(async (event) => {
  const { user } = await getUserSession(event);

  const requestContext = new RequestContext();
  requestContext.set("userId", user.id);

  const params = await readBody(event);

  params.requestContext = requestContext;
  params.memory = {
    resource: user.id.toString(),
    thread: params.id, 
  };
  const stream = await handleChatStream({
    version: "v6",
    mastra,
    agentId: "ragAgent",
    params,
    onError: (err) => {
      console.error("[Chat Stream Error]:", err);
      return err instanceof Error ? err.message : String(err);
    },
    messageMetadata: () => ({
      createdAt: new Date().toISOString(),
    }),
  });

  return createUIMessageStreamResponse({ stream });
});
