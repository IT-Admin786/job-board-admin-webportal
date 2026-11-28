import {
  ApiScreeningQuestion,
  ApiScreeningQuestionOption,
  screeningQuestionApiDataSchema,
  screeningQuestionApiSchema,
  ScreeningQuestionData,
  screeningQuestionOptionApiDataSchema,
  ScreeningQuestionOptionQueryParams,
  ScreeningQuestionQueryParams,
} from "@/lib/schemas/jobs-and-applications/screening-question";
import { RequestMethod } from "@/lib/types/api";
import {
  ScreeningQuestionOptionCreatePayload,
  ScreeningQuestionOptionPutPayload,
  ScreeningQuestionPayload,
  ScreeningQuestionPutPayload,
} from "@/lib/types/api/screening-question";
import { handleApiError } from "@/lib/utils";
import { api } from "@/lib/utils/api/requests";

export async function getScreeningQuestionsClient(
  query: ScreeningQuestionQueryParams,
): Promise<ApiPaginationResponse<ScreeningQuestionData>> {
  try {
    const response = await api({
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
    return handleApiError(e);
  }
}

export async function createScreeningQuestion(
  payload: ScreeningQuestionPayload,
): Promise<ApiResponse<ApiScreeningQuestion>> {
  try {
    const response = await api({
      path: "/screening-questions",
      method: RequestMethod.POST,
      body: payload,
    });

    return {
      ...response,
      data: response.data
        ? screeningQuestionApiSchema.parse(response.data)
        : undefined,
    };
  } catch (e) {
    return handleApiError(e);
  }
}

export async function updateScreeningQuestion({
  screeningQuestionId,
  screeningQuestion,
}: ScreeningQuestionPutPayload): Promise<ApiResponse> {
  try {
    return await api({
      path: `/screening-questions/${screeningQuestionId}`,
      method: RequestMethod.PUT,
      body: screeningQuestion,
    });
  } catch (e) {
    return handleApiError(e);
  }
}

export async function deleteScreeningQuestion(
  screeningQuestionId: string,
): Promise<ApiResponse> {
  try {
    return await api({
      path: `/screening-questions/${screeningQuestionId}`,
      method: RequestMethod.DELETE,
    });
  } catch (e) {
    return handleApiError(e);
  }
}

export async function activateScreeningQuestion(
  screeningQuestionId: string,
): Promise<ApiResponse> {
  try {
    return await api({
      path: `/screening-questions/${screeningQuestionId}/activate`,
      method: RequestMethod.PATCH,
    });
  } catch (e) {
    return handleApiError(e);
  }
}

export async function deactivateScreeningQuestion(
  screeningQuestionId: string,
): Promise<ApiResponse> {
  try {
    return await api({
      path: `/screening-questions/${screeningQuestionId}/deactivate`,
      method: RequestMethod.PATCH,
    });
  } catch (e) {
    return handleApiError(e);
  }
}

export async function getScreeningQuestionOptionsClient(
  query: ScreeningQuestionOptionQueryParams,
): Promise<ApiPaginationResponse<ApiScreeningQuestionOption[]>> {
  try {
    const response = await api({
      path: "/screening-question-options",
      query,
    });

    return {
      ...response,
      data: response.data
        ? screeningQuestionOptionApiDataSchema.parse(response.data)
        : [],
    };
  } catch (e) {
    return handleApiError(e);
  }
}

export async function createScreeningQuestionOption(
  payload: ScreeningQuestionOptionCreatePayload,
): Promise<ApiResponse> {
  try {
    return await api({
      path: "/screening-question-options",
      method: RequestMethod.POST,
      body: payload,
    });
  } catch (e) {
    return handleApiError(e);
  }
}

export async function updateScreeningQuestionOption({
  screeningQuestionOptionId,
  ...option
}: ScreeningQuestionOptionPutPayload): Promise<ApiResponse> {
  try {
    return await api({
      path: `/screening-question-options/${screeningQuestionOptionId}`,
      method: RequestMethod.PUT,
      body: option,
    });
  } catch (e) {
    return handleApiError(e);
  }
}

export async function deleteScreeningQuestionOption(
  screeningQuestionOptionId: string,
): Promise<ApiResponse> {
  try {
    return await api({
      path: `/screening-question-options/${screeningQuestionOptionId}`,
      method: RequestMethod.DELETE,
    });
  } catch (e) {
    return handleApiError(e);
  }
}
