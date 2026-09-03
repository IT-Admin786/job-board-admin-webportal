import z from "zod";

import { nameSchema } from "@/lib/schemas/common";

export const languageSchema = z.object({
  name: nameSchema({ name: "Language Name" }),
});

export type LanguageFormValues = z.infer<typeof languageSchema>;

export const languageDefaultValues: LanguageFormValues = {
  name: "",
};

export const languageApiSchema = languageSchema.extend({
  languageId: z.string(),
});

export const languageApiDataSchema = z.array(languageApiSchema);

export type Language = z.infer<typeof languageApiSchema>;
export type LanguagesData = Language[];
