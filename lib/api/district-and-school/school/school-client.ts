import {
  ApiSchool,
  schoolApiDataSchema,
  SchoolFormValues,
} from "@/lib/schemas/district-and-school/school";
import { RequestMethod } from "@/lib/types/api";
import { SchoolPutPayload } from "@/lib/types/api/school";
import { handleApiError } from "@/lib/utils";
import { api } from "@/lib/utils/api/requests";

export async function getSchoolsClient(
  query?: BaseApiQueryParams,
): Promise<ApiPaginationResponse<ApiSchool[]>> {
  try {
    const response = await api({
      path: "/schools",
      query,
    });

    return {
      ...response,
      data: response.data ? schoolApiDataSchema.parse(response.data) : [],
    };
  } catch (e) {
    return handleApiError(e);
  }
}

export async function createSchool(
  payload: SchoolFormValues,
): Promise<ApiResponse<ApiSchool>> {
  try {
    return await api<SchoolFormValues>({
      path: "/schools",
      method: RequestMethod.POST,
      body: payload,
    });
  } catch (e) {
    return handleApiError(e);
  }
}

export async function updateSchool(
  payload: SchoolPutPayload,
): Promise<ApiResponse<ApiSchool>> {
  try {
    const response = await api<Partial<SchoolFormValues>>({
      path: `/schools/${payload.schoolId}`,
      method: RequestMethod.PUT,
      body: payload.school,
    });
    return response;
  } catch (e) {
    return handleApiError(e);
  }
}

export async function deleteSchool(
  school: ApiSchool,
): Promise<ApiResponse<ApiSchool>> {
  try {
    const response = await api<ApiSchool>({
      path: `/schools/${school.schoolId}`,
      method: RequestMethod.DELETE,
    });
    return response;
  } catch (e) {
    return handleApiError(e);
  }
}

export async function restoreSchool(
  schoolId: string,
): Promise<ApiResponse<ApiSchool>> {
  try {
    const response = await api<ApiSchool>({
      path: `/schools/${schoolId}/restore`,
      method: RequestMethod.PATCH,
    });
    return response;
  } catch (e) {
    return handleApiError(e);
  }
}
