import { paramsSchema } from "#server/validator/validator";
import { mastra } from "#server/mastra";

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
