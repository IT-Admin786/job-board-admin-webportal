"use server";

import { VerifyAdminResponseData } from "@/lib/types/api/auth";
import { handleApiError } from "@/lib/utils";
import serverApi from "@/lib/utils/api/server-requests";

export async function verifyAdmin(): Promise<
  ApiResponse<VerifyAdminResponseData>
> {
  try {
    return await serverApi({ path: "/auth/me" });
  } catch (e) {
    return handleApiError(e);
  }
}
