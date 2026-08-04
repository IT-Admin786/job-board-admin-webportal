import {
  ConfigDataSchema,
  SystemConfigInput,
} from "@/lib/schemas/config-schema/config-schema";
import { debugLog } from "@/lib/utils";
import serverApi from "@/lib/utils/api/server-requests";

interface getSystemConfigProps {
  search?: string;
}

export async function getSystemConfig({
  search,
}: getSystemConfigProps): Promise<ApiResponse<SystemConfigInput[]>> {
  try {
    const response = await serverApi({
      path: "/system-configs",
      query: { search: search ?? "" },
    });
    debugLog.info("DEBUG - System Config Response:", response);
    return {
      ...response,
      data: response.data ? ConfigDataSchema.parse(response.data) : [],
    };
  } catch (error) {
    debugLog.error("DEBUG - System Config Error:", error);
    return {
      success: false,
      message: "Something went wrong",
      data: [],
    };
  }
}
