"use server";

import {
  languageApiDataSchema,
  LanguagesData,
} from "@/lib/schemas/master-management/language";
import serverApi from "@/lib/utils/api/server-requests";

type GetLanguagesParams = {
  search?: string;
  page?: string;
  limit?: string;
};

export async function getLanguages(
  query: GetLanguagesParams,
): Promise<ApiPaginationResponse<LanguagesData>> {
  try {
    const response = await serverApi({
      path: "/languages",
      query,
    });

    return {
      ...response,
      data: response.data ? languageApiDataSchema.parse(response.data) : [],
    };
  } catch {
    return {
      success: false,
      message: "Something went wrong",
      data: [],
    };
  }
}
