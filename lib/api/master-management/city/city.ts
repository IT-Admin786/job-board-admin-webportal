import { CityData, cityDataSchema } from "@/lib/schemas/master-management/city";
import serverApi from "@/lib/utils/api/server-requests";

type GetCitiesParams = {
  search?: string;
};

export async function getCities({
  search,
}: GetCitiesParams): Promise<ApiResponse<CityData>> {
  try {
    const response = await serverApi({
      path: "/cities",
      query: { search: search ?? "" },
    });
    return {
      ...response,
      data: response.data ? cityDataSchema.parse(response.data) : [],
    };
  } catch {
    return {
      success: false,
      message: "Something went wrong",
      data: [],
    };
  }
}
