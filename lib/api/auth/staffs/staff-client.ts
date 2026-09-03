import { ApiStaff, staffApiDataSchema } from "@/lib/schemas/auth/staff";
import { RequestMethod } from "@/lib/types/api";
import { handleApiError } from "@/lib/utils";
import { api } from "@/lib/utils/api/requests";

export const getStaffsClient = async (
  query?: BaseApiQueryParams,
): Promise<ApiPaginationResponse<ApiStaff[]>> => {
  try {
    const response = await api({
      method: RequestMethod.GET,
      path: "/admin/staffs",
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
