import {
  Config,
  configDataSchema,
} from "@/lib/schemas/config-schema/config-schema";
import serverApi from "@/lib/utils/api/server-requests";

interface getSystemConfigProps {
  search?: string;
}

export async function getSystemConfig({
  search,
}: getSystemConfigProps): Promise<ApiResponse<Config[]>> {
  try {
    const response = await serverApi({
      path: "/system-configs",
      query: { search: search ?? "" },
    });
    return {
      ...response,
      data: response.data ? configDataSchema.parse(response.data) : [],
    };
  } catch {
    return {
      success: false,
      message: "Something went wrong",
      data: [],
    };
  }
}
