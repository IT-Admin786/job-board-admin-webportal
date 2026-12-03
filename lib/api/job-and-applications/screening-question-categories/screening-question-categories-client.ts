import {
  screeningQuestionCategoryApiDataSchema,
  ScreeningQuestionCategoryData,
  ScreeningQuestionCategoryFormValues,
} from "@/lib/schemas/jobs-and-applications/screening-question-category";
import { RequestMethod } from "@/lib/types/api";
import { ScreeningQuestionCategoryPutPayload } from "@/lib/types/api/screening-question-category";
import { handleApiError } from "@/lib/utils";
import { api } from "@/lib/utils/api/requests";

export async function createScreeningQuestionCategory(
  payload: ScreeningQuestionCategoryFormValues,
): Promise<ApiResponse> {
  try {
    return await api({
      path: "/screening-question-categories",
      method: RequestMethod.POST,
      body: payload,
    });
  } catch (e) {
    return handleApiError(e);
  }
}

export async function updateScreeningQuestionCategory({
  screeningQuestionCategoryId,
  screeningQuestionCategory,
}: ScreeningQuestionCategoryPutPayload): Promise<ApiResponse> {
  try {
    return await api({
      path: `/screening-question-categories/${screeningQuestionCategoryId}`,
      method: RequestMethod.PUT,
      body: screeningQuestionCategory,
    });
  } catch (e) {
    return handleApiError(e);
  }
}

export async function deleteScreeningQuestionCategory(
  screeningQuestionCategoryId: string,
): Promise<ApiResponse> {
  try {
    return await api({
      path: `/screening-question-categories/${screeningQuestionCategoryId}`,
      method: RequestMethod.DELETE,
    });
  } catch (e) {
    return handleApiError(e);
  }
}

export async function activateScreeningQuestionCategory(
  screeningQuestionCategoryId: string,
): Promise<ApiResponse> {
  try {
    return await api({
      path: `/screening-question-categories/${screeningQuestionCategoryId}/activate`,
      method: RequestMethod.PATCH,
    });
  } catch (e) {
    return handleApiError(e);
  }
}

export async function deactivateScreeningQuestionCategory(
  screeningQuestionCategoryId: string,
): Promise<ApiResponse> {
  try {
    return await api({
      path: `/screening-question-categories/${screeningQuestionCategoryId}/deactivate`,
      method: RequestMethod.PATCH,
    });
  } catch (e) {
    return handleApiError(e);
  }
}

export async function getScreeningQuestionCategoriesClient(
  query: BaseApiQueryParams & { status?: string },
): Promise<ApiPaginationResponse<ScreeningQuestionCategoryData>> {
  try {
    const response = await api({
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
    return handleApiError(e);
  }
}
