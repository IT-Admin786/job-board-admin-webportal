"use server";

import {
  ApiStaffRole,
  staffRoleApiDataSchema,
} from "@/lib/schemas/auth/staff-role";
import { handleApiError } from "@/lib/utils";
import serverApi from "@/lib/utils/api/server-requests";

type GetStaffRoleParams = {
  search?: string;
  page?: string;
  limit?: string;
  status?: string;
};

export async function getStaffRoles(
  query: GetStaffRoleParams,
): Promise<ApiPaginationResponse<ApiStaffRole[]>> {
  try {
    const response = await serverApi({ path: "/staff-roles", query });

    return {
      ...response,
      data: response?.data ? staffRoleApiDataSchema.parse(response.data) : [],
    };
  } catch (e) {
    return handleApiError(e);
  }
}
