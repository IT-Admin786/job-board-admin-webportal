import {
  School,
  SchoolFormValues,
} from "@/lib/schemas/district-and-school/school";
import { RequestMethod } from "@/lib/types/api";
import { SchoolPutPayload } from "@/lib/types/api/school";
import { handleApiError } from "@/lib/utils";
import { api } from "@/lib/utils/api/requests";

export async function createSchool(
  payload: SchoolFormValues,
): Promise<ApiResponse<SchoolFormValues>> {
  try {
    return await api<SchoolFormValues>({
      path: "/schools",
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

export async function updateSchool(
  payload: SchoolPutPayload,
): Promise<ApiResponse<SchoolFormValues>> {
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
