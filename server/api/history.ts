export default defineEventHandler(async (event) => {
  const { user } = await getUserSession(event);

  const messages = await prisma.$queryRaw<
    {
      id: string;
      role: string;
      content: string;
    }[]
  >`
    SELECT
      id,
      role,
      content
    FROM mastra_messages
    WHERE "resourceId" = ${user.id}
    ORDER BY "createdAt" ASC;
  `;

  return messages.map((message) => {
    const parsed =
      typeof message.content === "string"
        ? JSON.parse(message.content)
        : message.content;

    return {
      id: message.id,
      role: message.role,
      parts: [
        {
          type: "text",
          text: parsed.content,
        },
      ],
    };
  });
});
