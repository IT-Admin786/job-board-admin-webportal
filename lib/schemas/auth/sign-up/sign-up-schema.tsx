import { z } from "zod";

import { emailSchema, strictPasswordSchema } from "@/lib/schemas/common";

export const signUpSchema = z.object({
  email: emailSchema,
  password: strictPasswordSchema,
  confirmPassword: z.string().min(1, "Please confirm your password"),
});

export type SignUpFormValues = z.infer<typeof signUpSchema>;

export const signUpDefaultValues: SignUpFormValues = {
  email: "",
  password: "",
  confirmPassword: "",
};
