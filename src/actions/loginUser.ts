"use server";

import { signIn } from "@/auth";
import * as z from "zod";

import { findUserByEmail } from "./user";
import { sendEmail } from "@/lib/mailer";
import { LoginSchema } from "@/validaton-schema";
import { DEFAULT_LOGIN_REDIRECT } from "@/routes";
import { generateEmailVerificationToken } from "@/lib/token";

type LoginResponse =
  | { error: string }
  | { success: string; redirectTo?: string };

export async function loginUser(
  values: z.infer<typeof LoginSchema>
): Promise<LoginResponse> {
  const validation = LoginSchema.safeParse(values);

  if (!validation.success) {
    return { error: "Invalid fields!" };
  }

  const { email, password } = validation.data;

  const existingUser = await findUserByEmail(email);

  if (!existingUser) {
    return { error: "Email does not exist!" };
  }

  // Email verification
  if (!existingUser.emailVerified) {
    const verificationToken =
      await generateEmailVerificationToken(existingUser.email);

    if (verificationToken) {
      const emailVerificationUrl =
        `${process.env.NEXT_PUBLIC_BASE_URL}` +
        `${process.env.NEXT_PUBLIC_EMAIL_VERIFICATION_ENDPOINT}`;

      const url = `${emailVerificationUrl}?token=${verificationToken.token}`;

      await sendEmail(
        "Nextjs Auth",
        verificationToken.email,
        "Activate your account",
        `<p>Click <a href="${url}">here</a> to activate your account.</p>`
      );

      return {
        success: "Verification email sent. Please verify your email.",
      };
    }
  }

  try {
    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    if (result?.error) {
      return { error: "Invalid credentials!" };
    }

    return {
      success: "Logged in successfully!",
      redirectTo: DEFAULT_LOGIN_REDIRECT,
    };
  } catch (error: unknown) {
    console.error("Login error:", error);
    return { error: "Something went wrong!" };
  }
}
