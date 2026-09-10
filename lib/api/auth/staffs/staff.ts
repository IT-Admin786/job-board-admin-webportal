"use server";

import {
  ApiStaff,
  staffApiDataSchema,
  staffApiSchema,
} from "@/lib/schemas/auth/staff";
import { handleApiError } from "@/lib/utils";
import serverApi from "@/lib/utils/api/server-requests";

type GetStaffsParams = BaseApiQueryParams & {
  staffRoleId?: string;
};

export async function getStaffs(
  query: GetStaffsParams,
): Promise<ApiPaginationResponse<ApiStaff[]>> {
  try {
    const response = await serverApi({ path: "/staffs", query });

    return {
      ...response,
      data: response?.data ? staffApiDataSchema.parse(response.data) : [],
    };
  } catch (e) {
    return handleApiError(e);
  }
}

export async function getStaff(
  staffId: string,
): Promise<ApiResponse<ApiStaff>> {
  try {
    const response = await serverApi({ path: `/staffs/${staffId}` });

    return {
      ...response,
      data: response?.data ? staffApiSchema.parse(response.data) : undefined,
    };
  } catch (e) {
    return handleApiError(e);
  }
}
