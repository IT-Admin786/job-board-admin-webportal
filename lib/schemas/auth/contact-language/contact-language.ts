import z from "zod";

import { idSchema } from "@/lib/schemas/common";
import { LanguageAbility } from "@/lib/types";

export const contactLanguageSchema = z.object({
  contactId: idSchema({ required: true }),
  languageId: idSchema({ name: "Language", required: true }),
  languageName: z.string().nullish(),
  speakingAbility: z.enum(LanguageAbility),
  readingAbility: z.enum(LanguageAbility),
  writingAbility: z.enum(LanguageAbility),
});

export type ContactLanguage = z.input<typeof contactLanguageSchema>;

export const contactLanguageDefaultValues: ContactLanguage = {
  contactId: "",
  languageId: "",
  languageName: null,
  speakingAbility: LanguageAbility.NONE,
  readingAbility: LanguageAbility.NONE,
  writingAbility: LanguageAbility.NONE,
};

export const contactLanguageApiSchema = contactLanguageSchema.extend({
  contactLanguageId: idSchema({ name: "Contact language id", required: true }),
});

export const contactLanguageApiDataSchema = z.array(contactLanguageApiSchema);

export type ApiContactLanguage = z.infer<typeof contactLanguageApiSchema>;
