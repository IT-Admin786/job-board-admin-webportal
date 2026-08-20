import { LanguageFormValues } from "@/lib/schemas/master-management/language/language-schema";
import { RequestMethod } from "@/lib/types/api";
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
