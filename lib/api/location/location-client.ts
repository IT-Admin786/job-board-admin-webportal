import {
  LOCATION_SEARCH_MIN_QUERY_LENGTH,
  LOCATION_SEARCH_RESULT_LIMIT,
} from "@/lib/constants";
import {
  ApiLocationAutocomplete,
  locationAutocompleteApiDataSchema,
} from "@/lib/schemas/location";
import { handleApiError } from "@/lib/utils";
import { api } from "@/lib/utils/api/requests";

export async function searchLocations(
  query: BaseApiQueryParams,
): Promise<ApiResponse<ApiLocationAutocomplete[]>> {
  const search = query.search?.trim() ?? "";

  if (search.length < LOCATION_SEARCH_MIN_QUERY_LENGTH) {
    return { success: true, message: "", data: [] };
  }

  try {
    const response = await api({
      path: "/locations/autocomplete",
      query: { search, limit: String(LOCATION_SEARCH_RESULT_LIMIT) },
    });

    return {
      ...response,
      data: response?.data
        ? locationAutocompleteApiDataSchema.parse(response.data)
        : [],
    };
  } catch (e) {
    return handleApiError(e);
  }
}
