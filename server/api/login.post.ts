import { loginValidator } from "#server/validator/validator";

export default defineEventHandler(async (event) => {
  const { email, password } = await readValidatedBody(
    event,
    loginValidator.parse,
  );

  const user = await prisma.user.findUnique({
    where: { email },
    select: { email: true, password: true, id: true,name:true },
  });

  if (!user) {
    throw createError({
      statusCode: 404,
      statusMessage: "User not found. Please sign up.",
    });
  }

  const isverified = await verifyPassword(user.password, password);

  if (!isverified) {
    throw createError({
      statusCode: 401,
      statusMessage: "Wrong password",
    });
  }
  const sessionUser = { id: user.id, email: user.email,name:user.name };
  await setUserSession(event, { user: sessionUser });
  return { success: true };
});