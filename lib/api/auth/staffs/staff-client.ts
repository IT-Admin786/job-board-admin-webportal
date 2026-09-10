import {
  ApiStaff,
  CreateStaff,
  Staff,
  staffApiDataSchema,
} from "@/lib/schemas/auth/staff";
import { RequestMethod } from "@/lib/types/api";
import { StaffPutPayload } from "@/lib/types/api/staff";
import { handleApiError } from "@/lib/utils";
import { api } from "@/lib/utils/api/requests";

export const getStaffsClient = async (
  query?: BaseApiQueryParams,
): Promise<ApiPaginationResponse<ApiStaff[]>> => {
  try {
    const response = await api({
      method: RequestMethod.GET,
      path: "/staffs",
      query,
    });

    return {
      ...response,
      data: response?.data ? staffApiDataSchema.parse(response.data) : [],
    };
  } catch (e) {
    return handleApiError(e);
  }
};

export async function createStaff(staff: Staff): Promise<ApiResponse<Staff>> {
  try {
    if (!staff.password) {
      return {
        success: false,
        message: "Password is required",
      };
    }

    const response = await api<CreateStaff>({
      path: "/staffs",
      method: RequestMethod.POST,
      body: staff as CreateStaff,
    });
    return response;
  } catch (e) {
    return handleApiError(e);
  }
}

export async function updateStaff(
  payload: StaffPutPayload,
): Promise<ApiResponse<Staff>> {
  try {
    const { password: _password, ...staff } = payload.staff;

    const response = await api<Partial<Staff>>({
      path: `/staffs/${payload.staffId}`,
      method: RequestMethod.PUT,
      body: staff,
    });
    return response;
  } catch (e) {
    return handleApiError(e);
  }
}

export async function deleteStaff(
  staff: ApiStaff,
): Promise<ApiResponse<ApiStaff>> {
  try {
    const response = await api({
      path: `/staffs/${staff.staffId}`,
      method: RequestMethod.DELETE,
    });
    return response;
  } catch (e) {
    return handleApiError(e);
  }
}

export async function activateStaff(
  staffId: string,
): Promise<ApiResponse<ApiStaff>> {
  try {
    const response = await api<ApiStaff>({
      path: `/staffs/${staffId}/activate`,
      method: RequestMethod.PATCH,
    });
    return response;
  } catch (e) {
    return handleApiError(e);
  }
}

export async function deactivateStaff(
  staffId: string,
): Promise<ApiResponse<ApiStaff>> {
  try {
    const response = await api<ApiStaff>({
      path: `/staffs/${staffId}/deactivate`,
      method: RequestMethod.PATCH,
    });
    return response;
  } catch (e) {
    return handleApiError(e);
  }
}

export async function restoreStaff(
  staffId: string,
): Promise<ApiResponse<ApiStaff>> {
  try {
    const response = await api<ApiStaff>({
      path: `/staffs/${staffId}/restore`,
      method: RequestMethod.PATCH,
    });
    return response;
  } catch (e) {
    return handleApiError(e);
  }
}
