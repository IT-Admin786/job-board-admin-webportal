import {
  District,
  DistrictFormValues,
} from "@/lib/schemas/district-and-school/district";
import { RequestMethod } from "@/lib/types/api";
import { DistrictPutPayload } from "@/lib/types/api/district";
import { handleApiError } from "@/lib/utils";
import { api } from "@/lib/utils/api/requests";

export async function createDistrict(
  payload: DistrictFormValues,
): Promise<ApiResponse<DistrictFormValues>> {
  try {
    return await api<DistrictFormValues>({
      path: "/districts",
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

export async function updateDistrict(
  payload: DistrictPutPayload,
): Promise<ApiResponse<DistrictFormValues>> {
  try {
    const response = await api<Partial<DistrictFormValues>>({
      path: `/districts/${payload.districtId}`,
      method: RequestMethod.PUT,
      body: payload.district,
    });
    return response;
  } catch (e) {
    return handleApiError(e);
  }
}

export async function deleteDistrict(
  district: District,
): Promise<ApiResponse<District>> {
  try {
    const response = await api<District>({
      path: `/districts/${district.districtId}`,
      method: RequestMethod.DELETE,
    });
    return response;
  } catch (e) {
    return handleApiError(e);
  }
}

export async function restoreDistrict(
  districtId: string,
): Promise<ApiResponse<District>> {
  try {
    const response = await api<District>({
      path: `/districts/${districtId}/restore`,
      method: RequestMethod.PATCH,
    });
    return response;
  } catch (e) {
    return handleApiError(e);
  }
}
