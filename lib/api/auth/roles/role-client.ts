import { ApiRole, Role } from "@/lib/schemas/auth/role";
import { RequestMethod } from "@/lib/types/api";
import { RolePutPayload } from "@/lib/types/api/role";
import { handleApiError } from "@/lib/utils";
import { api } from "@/lib/utils/api/requests";

export async function createRole(role: Role): Promise<ApiResponse<Role>> {
  try {
    const response = await api<Role>({
      path: "/roles",
      method: RequestMethod.POST,
      body: role,
    });
    return response;
  } catch (e) {
    return handleApiError(e);
  }
}

export async function updateRole(
  payload: RolePutPayload,
): Promise<ApiResponse<Role>> {
  try {
    const response = await api<Partial<Role>>({
      path: `/roles/${payload.roleId}`,
      method: RequestMethod.PUT,
      body: payload.role,
    });
    return response;
  } catch (e) {
    return handleApiError(e);
  }
}

export async function deleteRole(role: ApiRole): Promise<ApiResponse<ApiRole>> {
  try {
    const response = await api<Role>({
      path: `/roles/${role.roleId}`,
      method: RequestMethod.DELETE,
    });
    return response;
  } catch (e) {
    return handleApiError(e);
  }
}
