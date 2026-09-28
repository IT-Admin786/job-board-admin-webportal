import { z } from "zod";

import { emailSchema } from "@/lib/schemas/common";

export const signInSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, "Password is required"),
});
export type SignInFormValues = z.infer<typeof signInSchema>;

export const signInDefaultValues: SignInFormValues = {
  email: "",
  password: "",
};
