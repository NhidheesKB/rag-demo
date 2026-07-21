import FileService from "#server/service/file-service"

const fileService = new FileService()
export default defineEventHandler(async (event) => {
    const { user } = await getUserSession(event)
    return await fileService.getFiles(user)

})