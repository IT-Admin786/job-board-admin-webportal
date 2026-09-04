import {
  School,
  schoolApiDataSchema,
  SchoolData,
  SchoolFormValues,
} from "@/lib/schemas/district-and-school/school";
import { RequestMethod } from "@/lib/types/api";
import { SchoolFindParams, SchoolPutPayload } from "@/lib/types/api/school";
import { handleApiError } from "@/lib/utils";
import { api } from "@/lib/utils/api/requests";

export async function getSchoolsClient(
  query: SchoolFindParams,
): Promise<ApiPaginationResponse<SchoolData>> {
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
): Promise<ApiResponse<School>> {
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
): Promise<ApiResponse<School>> {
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
  school: School,
): Promise<ApiResponse<School>> {
  try {
    const response = await api<School>({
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
): Promise<ApiResponse<School>> {
  try {
    const response = await api<School>({
      path: `/schools/${schoolId}/restore`,
      method: RequestMethod.PATCH,
    });
    return response;
  } catch (e) {
    return handleApiError(e);
  }
}
