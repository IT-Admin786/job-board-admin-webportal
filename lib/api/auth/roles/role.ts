import { roleApiDataSchema } from "@/lib/schemas/auth/role";
import { RoleApiResponse } from "@/lib/types/api/role";
import { handleApiError } from "@/lib/utils";
import serverApi from "@/lib/utils/api/server-requests";

type GetRoleParams = {
  search?: string;
  page?: string;
  limit?: string;
};

export async function getRoles(query: GetRoleParams): Promise<RoleApiResponse> {
  try {
    const response = await serverApi({ path: "/roles", query });

    return {
      ...response,
      data: response?.data ? roleApiDataSchema.parse(response.data) : [],
    };
  } catch (e) {
    return { ...handleApiError(e), total: 0 };
  }
}
