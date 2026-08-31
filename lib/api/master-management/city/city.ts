import {
  cityApiDataSchema,
  CityData,
} from "@/lib/schemas/master-management/city";
import serverApi from "@/lib/utils/api/server-requests";

type GetCitiesParams = {
  search?: string;
  page?: string;
  limit?: string;
  status?: string;
};

export async function getCities(
  query?: GetCitiesParams,
): Promise<ApiPaginationResponse<CityData>> {
  try {
    const response = await serverApi({
      path: "/cities",
      query,
    });

    return {
      ...response,
      data: response.data ? cityApiDataSchema.parse(response.data) : [],
    };
  } catch {
    return {
      success: false,
      message: "Something went wrong",
      data: [],
    };
  }
}
