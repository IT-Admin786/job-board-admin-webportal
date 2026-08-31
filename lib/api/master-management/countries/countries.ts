"use server";

import {
  ApiCountry,
  countryApiDataSchema,
} from "@/lib/schemas/master-management/country";
import serverApi from "@/lib/utils/api/server-requests";

type GetCountriesParams = {
  search?: string;
  page?: string;
  limit?: string;
  status?: string;
};

export async function getCountries(
  query?: GetCountriesParams,
): Promise<ApiPaginationResponse<ApiCountry[]>> {
  try {
    const response = await serverApi({
      path: "/countries",
      query,
    });

    return {
      ...response,
      data: response.data ? countryApiDataSchema.parse(response.data) : [],
    };
  } catch {
    return {
      success: false,
      message: "Something went wrong",
      data: [],
    };
  }
}
