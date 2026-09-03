import {
  Language,
  LanguageFormValues,
} from "@/lib/schemas/master-management/language/language-schema";
import { RequestMethod } from "@/lib/types/api";
import { LanguagePutPayload } from "@/lib/types/api/language";
import { handleApiError } from "@/lib/utils";
import { api } from "@/lib/utils/api/requests";

export async function createLanguage(
  payload: LanguageFormValues,
): Promise<ApiResponse<LanguageFormValues>> {
  try {
    return await api<LanguageFormValues>({
      path: "/languages",
      method: RequestMethod.POST,
      body: payload,
    });
  } catch {
    return {
      success: false,
      message: "Something went wrong",
    };
  }
}

export async function updateLanguage(
  payload: LanguagePutPayload,
): Promise<ApiResponse<LanguageFormValues>> {
  try {
    const response = await api<Partial<LanguageFormValues>>({
      path: `/languages/${payload.languageId}`,
      method: RequestMethod.PUT,
      body: payload.language,
    });
    return response;
  } catch (e) {
    return handleApiError(e);
  }
}

export async function deleteLanguage(
  language: Language,
): Promise<ApiResponse<Language>> {
  try {
    const response = await api<Language>({
      path: `/languages/${language.languageId}`,
      method: RequestMethod.DELETE,
    });
    return response;
  } catch (e) {
    return handleApiError(e);
  }
}
