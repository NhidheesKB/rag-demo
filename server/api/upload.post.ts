import FileService from "#server/service/file-service";

const fileService = new FileService();
export default defineEventHandler(async (event) => {
  const form = await readMultipartFormData(event);
  const types = [
    "application/pdf",
    "text/plain",
    "application/msword",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  ];
    
  const file = form?.find((item) => item.name === "files");
  if (!file || !file.data || !file.type || !types.includes(file?.type)) {
    throw createError({
      statusCode: 400,
      statusMessage: "No file uploaded or Unsupported File Type",
    });
  }
  const { user } = await getUserSession(event);

  return await fileService.storeFile(file, user);
});
