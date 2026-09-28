import { API_PATHS } from "@/lib/constants";
import { RequestMethod } from "@/lib/types/api";
import { LoginPayload, LoginResponseData } from "@/lib/types/api/sign-in";
import { handleApiError } from "@/lib/utils";
import { api } from "@/lib/utils/api/requests";

export async function loginAdmin(
  payload: LoginPayload,
): Promise<ApiResponse<LoginResponseData>> {
  try {
    return await api<LoginPayload>({
      path: API_PATHS.AUTH.LOGIN,
      method: RequestMethod.POST,
      body: payload,
    });
  } catch (e) {
    return handleApiError(e);
  }
}
