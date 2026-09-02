"use server";

import {
  districtApiDataSchema,
  DistrictData,
} from "@/lib/schemas/district-and-school/district";
import { handleApiError } from "@/lib/utils";
import serverApi from "@/lib/utils/api/server-requests";

type GetDistrictsParams = {
  search?: string;
  page?: string;
  limit?: string;
};

export async function getDistricts(
  query: GetDistrictsParams,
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
