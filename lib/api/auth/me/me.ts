import { AuthUser } from "@/lib/types/api/auth";
import { handleApiError } from "@/lib/utils";
import { api } from "@/lib/utils/api/requests";

export async function verifyAdmin(): Promise<ApiResponse<AuthUser>> {
  try {
    return await api({ path: "/auth/staff/me" });
  } catch (e) {
    return handleApiError(e);
  }
}
