import { get } from "@vercel/blob";
import { paramsSchema } from "#server/validator/validator";
import FileService from "#server/service/file-service";
const fileService = new FileService();
export default defineEventHandler(async (event) => {
  const params = paramsSchema.parse({
    id: getRouterParam(event, "id"),
  });
  const { user } = await getUserSession(event);

  const file = await fileService.findOne(user, params.id);

  if (!file) {
    throw createError({
      statusCode: 404,
      statusMessage: "Document not found",
    });
  }

  const result = await get(file.url, {
    access: "private",
  });
  if (!result) {
    throw createError({
      statusCode: 404,
      statusMessage: "Document not found",
    });
  }

  if (result.statusCode !== 200) {
    throw createError({
      statusCode: 404,
      statusMessage: "Blob not found",
    });
  }

  setHeader(event, "Content-Type", result.blob.contentType);
  setHeader(event, "Content-Disposition", "inline");

  return result.stream;
});
