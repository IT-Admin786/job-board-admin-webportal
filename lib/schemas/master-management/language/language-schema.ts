import z from "zod";

import { nameSchema } from "@/lib/schemas/common";

export const LanguageSchema = z.object({
  name: nameSchema({ customMessage: "Language Name is required." }),
});

export const LanguageDataSchema = z.array(
  LanguageSchema.extend({
    languageId: z.string().trim().min(1, "Language Code is required."),
  }),
);
export const LanguageDefaultValues: LanguageFormValues = {
  name: "",
};

export type LanguageFormValues = z.infer<typeof LanguageSchema>;
export type Languages = z.infer<typeof LanguageDataSchema>[number];
export type LanguagesData = z.infer<typeof LanguageDataSchema>;
