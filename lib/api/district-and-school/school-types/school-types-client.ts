import {
  ApiSchoolType,
  SchoolTypeFormValues,
} from "@/lib/schemas/district-and-school/school-type";
import { RequestMethod } from "@/lib/types/api";
import { SchoolTypePutPayload } from "@/lib/types/api/school-type";
import { handleApiError } from "@/lib/utils";
import { api } from "@/lib/utils/api/requests";

export async function createSchoolType(
  payload: SchoolTypeFormValues,
): Promise<ApiResponse<SchoolTypeFormValues>> {
  try {
    return await api<SchoolTypeFormValues>({
      path: "/school-types",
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

export async function getSchoolTypeById(
  schoolTypeId: string,
): Promise<ApiResponse<ApiSchoolType>> {
  try {
    const response = await api<ApiSchoolType>({
      path: `/school-types/${schoolTypeId}`,
      method: RequestMethod.GET,
    });
    return response;
  } catch (e) {
    return handleApiError(e);
  }
}

export async function updateSchoolType(
  payload: SchoolTypePutPayload,
): Promise<ApiResponse<SchoolTypeFormValues>> {
  try {
    const response = await api<Partial<SchoolTypeFormValues>>({
      path: `/school-types/${payload.schoolTypeId}`,
      method: RequestMethod.PUT,
      body: payload.schoolType,
    });
    return response;
  } catch (e) {
    return handleApiError(e);
  }
}

export async function deleteSchoolType(
  schoolType: ApiSchoolType,
): Promise<ApiResponse<ApiSchoolType>> {
  try {
    const response = await api<ApiSchoolType>({
      path: `/school-types/${schoolType.schoolTypeId}`,
      method: RequestMethod.DELETE,
    });
    return response;
  } catch (e) {
    return handleApiError(e);
  }
}

export async function restoreSchoolType(
  schoolTypeId: string,
): Promise<ApiResponse<ApiSchoolType>> {
  try {
    const response = await api<ApiSchoolType>({
      path: `/school-types/${schoolTypeId}/restore`,
      method: RequestMethod.PATCH,
    });
    return response;
  } catch (e) {
    return handleApiError(e);
  }
}
