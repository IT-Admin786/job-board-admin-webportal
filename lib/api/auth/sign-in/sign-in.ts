"use server";

import { cookies } from "next/headers";

import { API_PATHS } from "@/lib/constants";
import { RequestMethod } from "@/lib/types/api";
import { LoginPayload, LoginResponseData } from "@/lib/types/api/sign-in";
import { handleApiError } from "@/lib/utils";
import serverApi from "@/lib/utils/api/server-requests";

export async function loginAdmin(
  payload: LoginPayload,
): Promise<ApiResponse<LoginResponseData>> {
  try {
    const response: ApiResponse<LoginResponseData> =
      await serverApi<LoginPayload>({
        path: API_PATHS.AUTH.LOGIN,
        method: RequestMethod.POST,
        body: payload,
      });

    if (response?.success && response.data?.accessToken) {
      const cookieStore = await cookies();

      cookieStore.set("Authentication", response.data.accessToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
      });
    }

    return response;
  } catch (e) {
    return handleApiError(e);
  }
}
