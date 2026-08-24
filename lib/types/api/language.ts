import { LanguageFormValues } from "@/lib/schemas/master-management/language";

export type LanguagePutPayload = {
  languageId: string;
  language: Partial<LanguageFormValues>;
};
