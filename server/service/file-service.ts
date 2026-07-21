import { User } from "#auth-utils";

export default class FileService {

    async getFiles(user: User) {
        return await prisma.file.findMany({
            where: { user_id: user.id }, select: {
                id: true,
                filename: true,
                url: true,
                size: true,
                status: true,
                created_at: true
            }
        })


    }
}