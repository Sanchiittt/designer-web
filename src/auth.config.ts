import { LoginSchema } from "@/validaton-schema";
import bcrypt from "bcryptjs";
import type { NextAuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { findUserByEmail } from "./actions/user";

export default {
  providers: [
    Credentials({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },

      async authorize(credentials) {
        const validation = LoginSchema.safeParse(credentials);
        if (!validation.success) return null;

        const { email, password } = validation.data;

        const user = await findUserByEmail(email);
        if (!user || !user.password) return null;

        const passwordMatch = await bcrypt.compare(
          password,
          user.password
        );

        return passwordMatch ? user : null;
      },
    }),
  ],
} satisfies NextAuthOptions;
