"use server";

import {
  screeningQuestionCategoryApiDataSchema,
  ScreeningQuestionCategoryData,
} from "@/lib/schemas/jobs-and-applications/screening-question-category";
import { debugLog } from "@/lib/utils";
import serverApi from "@/lib/utils/api/server-requests";

export async function getScreeningQuestionCategories(
  query: BaseApiQueryParams,
): Promise<ApiPaginationResponse<ScreeningQuestionCategoryData>> {
  try {
    const response = await serverApi({
      path: "/screening-question-categories",
      query,
    });

    return {
      ...response,
      data: response.data
        ? screeningQuestionCategoryApiDataSchema.parse(response.data)
        : [],
    };
  } catch (e) {
    debugLog.info("error", e);
    return {
      success: false,
      message: "Something went wrong",
      data: [],
    };
  }
}
