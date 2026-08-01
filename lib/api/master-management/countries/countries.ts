"use server";

import {
  CountriesData,
  countriesDataSchema,
} from "@/lib/schemas/master-management/country";
import serverApi from "@/lib/utils/api/server-requests";

interface GetCountriesProps {
  search?: string;
}

export async function getCountries({
  search,
}: GetCountriesProps): Promise<ApiResponse<CountriesData>> {
  try {
    const response = await serverApi({
      path: "/countries",
      query: { search: search ?? "" },
    });

    return {
      ...response,
      data: response.data ? countriesDataSchema.parse(response.data) : [],
    };
  } catch {
    return {
      success: false,
      message: "Something went wrong",
      data: [],
    };
  }
}
