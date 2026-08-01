"use server";

import {
  StatesData,
  statesDataSchema,
} from "@/lib/schemas/master-management/state";
import serverApi from "@/lib/utils/api/server-requests";

interface GetStatesProps {
  search?: string;
}

export async function getStates({
  search,
}: GetStatesProps): Promise<ApiResponse<StatesData>> {
  "use server";

  try {
    const response = await serverApi({
      path: "/states",
      query: { search: search ?? "" },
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
