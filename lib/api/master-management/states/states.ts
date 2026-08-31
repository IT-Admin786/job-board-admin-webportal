"use server";

import {
  StatesData,
  statesDataSchema,
} from "@/lib/schemas/master-management/state";
import serverApi from "@/lib/utils/api/server-requests";

type GetStatesProps = {
  search?: string;
  page?: string;
  limit?: string;
  status?: string;
};

export async function getStates(
  query?: GetStatesProps,
): Promise<ApiPaginationResponse<StatesData>> {
  try {
    const response = await serverApi({
      path: "/states",
      query,
    });

    return {
      ...response,
      data: response.data ? statesDataSchema.parse(response.data) : [],
    };
  } catch {
    return {
      success: false,
      message: "Something went wrong",
      data: [],
    };
  }
}
