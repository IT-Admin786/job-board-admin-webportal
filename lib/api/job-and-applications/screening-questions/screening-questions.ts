"use server";

import {
  screeningQuestionApiDataSchema,
  ScreeningQuestionData,
  ScreeningQuestionQueryParams,
} from "@/lib/schemas/jobs-and-applications/screening-question";
import { debugLog } from "@/lib/utils";
import serverApi from "@/lib/utils/api/server-requests";

export async function getScreeningQuestions(
  query: ScreeningQuestionQueryParams,
): Promise<ApiPaginationResponse<ScreeningQuestionData>> {
  try {
    const response = await serverApi({
      path: "/screening-questions",
      query,
    });

    return {
      ...response,
      data: response.data
        ? screeningQuestionApiDataSchema.parse(response.data)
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
