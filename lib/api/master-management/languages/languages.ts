import {
  LanguageDataSchema,
  LanguagesData,
} from "@/lib/schemas/master-management/language/language-schema";
import { debugLog } from "@/lib/utils";
import ServerApi from "@/lib/utils/api/server-requests";

interface LanguageDetailsParams {
  search?: string;
}

export async function getLanguages({
  search,
}: LanguageDetailsParams): Promise<ApiResponse<LanguagesData>> {
  try {
    const response = await ServerApi({
      path: "/languages",
      query: { search: search ?? "" },
    });
    return {
      ...response,
      data: response.data ? LanguageDataSchema.parse(response.data) : [],
    };
  } catch (error) {
    debugLog.error(error);
    return {
      success: false,
      message: "Something went wrong",
      data: [],
    };
  }
}
