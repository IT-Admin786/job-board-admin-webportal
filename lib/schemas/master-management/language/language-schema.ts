import z from "zod";

import { nameSchema } from "@/lib/schemas/common";

export const languageSchema = z.object({
  name: nameSchema({ name: "Language Name" }),
});

export const languageDataSchema = z.array(
  languageSchema.extend({
    languageId: z.string().trim().min(1, "Language Code is required."),
  }),
);
export const languageDefaultValues: LanguageFormValues = {
  name: "",
};

export type LanguageFormValues = z.infer<typeof languageSchema>;
export type Languages = z.infer<typeof languageDataSchema>[number];
export type LanguagesData = z.infer<typeof languageDataSchema>;
