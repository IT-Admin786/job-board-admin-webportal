import { SystemConfigInput } from "@/lib/schemas/config-schema/config-schema";
import { RequestMethod } from "@/lib/types/api";
import { api } from "@/lib/utils/api/requests";

export async function CreateSystemConfig(
  payload: SystemConfigInput,
): Promise<ApiResponse<SystemConfigInput>> {
  try {
    return await api<SystemConfigInput>({
      path: "/system-configs",
      method: RequestMethod.POST,
      body: payload,
    });
  } catch {
    return {
      success: false,
      message: "Something went wrong",
    };
  }
}
