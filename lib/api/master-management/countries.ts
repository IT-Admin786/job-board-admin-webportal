import {
  CountriesData,
  countriesDataSchema,
} from "@/lib/schemas/master-management/countries/country-schemas";
import serverApi from "@/lib/utils/api/server-requests";

export async function getCountries(): Promise<ApiResponse<CountriesData>> {
  try {
    const response = await serverApi({ path: "/countries" });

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
