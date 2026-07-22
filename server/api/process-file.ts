import { paramsSchema } from "#server/validator/validator";
import { Workflow } from "@mastra/core/workflows";
import { mastra } from "../mastra";

export default defineEventHandler(async (event) => {
  const { id } = await readValidatedBody(event, paramsSchema.parse);
  const workflow = mastra.getWorkflow("fileProcess");
  const run = await workflow.createRun();
  const result = await run.start({
    inputData: {
      id,
    },
  });

  return result;
});
