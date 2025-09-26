import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { PrismaClient } from "@/lib/generated/prisma";
import { nextCookies } from "better-auth/next-js";

const prisma = new PrismaClient();

export const auth = betterAuth({
  database: prismaAdapter(prisma, { provider: "postgresql" }),
  emailAndPassword: {
    enabled: true,
  },
  socialProviders: {
    github: {
      clientId: "", // REPLACE WITH YOUR GITHUB CLIENT ID
      clientSecret: "", // REPLACE WITH YOUR GITHUB CLIENT SECRET
    },
    google: {
      clientId: "", // REPLACE WITH YOUR GOOGLE CLIENT ID
      clientSecret: "", // REPLACE WITH YOUR GOOGLE CLIENT SECRET
    },
  },
  plugins: [nextCookies()],
});
