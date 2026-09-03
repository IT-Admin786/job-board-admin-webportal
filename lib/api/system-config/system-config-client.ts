import {
  Config,
  SystemConfigInput,
} from "@/lib/schemas/config-schema/config-schema";
import { RequestMethod } from "@/lib/types/api";
import { SystemConfigPutPayload } from "@/lib/types/api/system-config";
import { handleApiError } from "@/lib/utils";
import { api } from "@/lib/utils/api/requests";

export async function createSystemConfig(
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

export async function updateSystemConfig(
  payload: SystemConfigPutPayload,
): Promise<ApiResponse<SystemConfigInput>> {
  try {
    const response = await api<Partial<SystemConfigInput>>({
      path: `/system-configs/${payload.systemConfigId}`,
      method: RequestMethod.PUT,
      body: payload.config,
    });
    return response;
  } catch (e) {
    return handleApiError(e);
  }
}

export async function deleteSystemConfig(
  config: Config,
): Promise<ApiResponse<Config>> {
  try {
    const response = await api<Config>({
      path: `/system-configs/${config.systemConfigId}`,
      method: RequestMethod.DELETE,
    });
    return response;
  } catch (e) {
    return handleApiError(e);
  }
}
