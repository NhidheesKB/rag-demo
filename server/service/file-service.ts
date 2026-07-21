import { User, UserSession } from "#auth-utils";
import {  put } from "@vercel/blob";
import { MultiPartData } from "h3";

export default class FileService {
  async getFiles(user: User) {
    return await prisma.file.findMany({
      where: { user_id: user.id },
      select: {
        id: true,
        filename: true,
        size: true,
        status: true,
        created_at: true,
      },
    });
  }
  async storeFile(file: MultiPartData, user: User) {
    const blob = await put(file.filename!, file.data, {
      access: "private",
      addRandomSuffix: true,
    });

    const data = await prisma.file.create({
      data: {
        user_id: user.id,
        mimeType: blob.contentType,
        url: blob.url,
        size: file.data.length,
        filename: blob.pathname,
        originalName: file.filename!,
      },
      select:{id:true}
    });
    return data
  }

  async findOne(user: User,id: number){
    return await prisma.file.findFirst({
      where:{
        id,user_id:user.id
      }
    })
  }
}
