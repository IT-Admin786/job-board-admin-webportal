"use server";

import {
  districtApiDataSchema,
  DistrictData,
} from "@/lib/schemas/district-and-school/district";
import { DistrictFindParams } from "@/lib/types/api/district";
import { handleApiError } from "@/lib/utils";
import serverApi from "@/lib/utils/api/server-requests";

export async function getDistricts(
  query: DistrictFindParams,
): Promise<ApiPaginationResponse<DistrictData>> {
  try {
    const response = await serverApi({
      path: "/districts",
      query,
    });

    return {
      ...response,
      data: response.data ? districtApiDataSchema.parse(response.data) : [],
    };
  } catch (e) {
    return handleApiError(e);
  }
}
