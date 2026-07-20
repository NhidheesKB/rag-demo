import { prisma } from "../utils/db";
import { signupValidator } from "#server/validator/validator";

export default defineEventHandler(async (event) => {

  const { email, name, password } = await readValidatedBody(
    event,
    signupValidator.parse
  );
  const existingUser = await prisma.user.findUnique({
    where: { email }
  });

  if (existingUser) {
    throw createError({
      statusCode: 409,
      statusMessage: "User already exists. Please login."
    });
  }
  const hashedPassword = await hashPassword(password);
  await prisma.user.create({
    data: {
      email,
      name,
      password: hashedPassword
    }
  });
  return {
    success: true,
    message: "User created successfully"
  };

});