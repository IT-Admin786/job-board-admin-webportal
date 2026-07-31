"use server";

import { revalidatePath } from "next/cache";

import { PATHS } from "@/lib/constants/common";
import {
  StateFormValues,
  StatesData,
  statesDataSchema,
} from "@/lib/schemas/master-management/state";
import { RequestMethod } from "@/lib/types/api";
import serverApi from "@/lib/utils/api/server-requests";

interface GetStatesProps {
  search?: string;
}

export async function getStates({
  search,
}: GetStatesProps): Promise<ApiResponse<StatesData>> {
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

export async function createState(
  payload: StateFormValues,
): Promise<ApiResponse> {
  try {
    const response = await serverApi({
      path: "/states",
      method: RequestMethod.POST,
      body: {
        name: payload.name,
        code: payload.code,
        countryId: Number(payload.countryId),
      },
    });

    if (response.success) {
      revalidatePath(PATHS.MASTER_MANAGEMENT.STATE);
    }

    return response;
  } catch {
    return {
      success: false,
      message: "Something went wrong",
    };
  }
}
