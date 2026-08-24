"use server";

import {
  masterApiDataSchema,
  MasterData,
} from "@/lib/schemas/master-management/master";
import serverApi from "@/lib/utils/api/server-requests";

type GetMastersParams = {
  search?: string;
  page?: string;
  limit?: string;
  status?: string;
};

export async function getMasters({
  status,
  ...query
}: GetMastersParams): Promise<ApiPaginationResponse<MasterData>> {
  try {
    const response = await serverApi({
      path: "/masters",
      query: { ...query, activeStatus: status ?? "" },
    });

    return {
      ...response,
      data: response.data ? masterApiDataSchema.parse(response.data) : [],
    };
  } catch {
    return {
      success: false,
      message: "Something went wrong",
      data: [],
    };
  }
}
