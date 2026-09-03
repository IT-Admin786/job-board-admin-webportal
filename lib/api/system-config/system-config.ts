"use server";

import {
  Config,
  configDataSchema,
} from "@/lib/schemas/config-schema/config-schema";
import serverApi from "@/lib/utils/api/server-requests";

type GetSystemConfigParams = {
  search?: string;
  page?: string;
  limit?: string;
};

export async function getSystemConfig(
  query: GetSystemConfigParams,
): Promise<ApiPaginationResponse<Config[]>> {
  try {
    const response = await serverApi({
      path: "/system-configs",
      query,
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
