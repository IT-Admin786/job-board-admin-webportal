import { ApiStaffRole, StaffRole } from "@/lib/schemas/auth/staff-role";
import { RequestMethod } from "@/lib/types/api";
import { StaffRolePutPayload } from "@/lib/types/api/staff-role";
import { handleApiError } from "@/lib/utils";
import { api } from "@/lib/utils/api/requests";

export async function createStaffRole(
  staffRole: StaffRole,
): Promise<ApiResponse<StaffRole>> {
  try {
    const response = await api<StaffRole>({
      path: "/staff-roles",
      method: RequestMethod.POST,
      body: staffRole,
    });
    return response;
  } catch (e) {
    return handleApiError(e);
  }
}

export async function updateStaffRole(
  payload: StaffRolePutPayload,
): Promise<ApiResponse<StaffRole>> {
  try {
    const response = await api<Partial<StaffRole>>({
      path: `/staff-roles/${payload.staffRoleId}`,
      method: RequestMethod.PUT,
      body: payload.staffRole,
    });
    return response;
  } catch (e) {
    return handleApiError(e);
  }
}

export async function deleteStaffRole(
  staffRole: ApiStaffRole,
): Promise<ApiResponse<ApiStaffRole>> {
  try {
    const response = await api<StaffRole>({
      path: `/staff-roles/${staffRole.staffRoleId}`,
      method: RequestMethod.DELETE,
    });
    return response;
  } catch (e) {
    return handleApiError(e);
  }
}
