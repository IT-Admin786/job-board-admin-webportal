import {
  ApiSchool,
  schoolApiDataSchema,
} from "@/lib/schemas/district-and-school";
import { handleApiError } from "@/lib/utils";
import { api } from "@/lib/utils/api/requests";

export async function getSchoolsClient(
  query: BaseApiQueryParams,
): Promise<ApiPaginationResponse<ApiSchool[]>> {
  try {
    const response = await api({
      path: "/schools",
      query,
    });

    return {
      ...response,
      data: response.data ? schoolApiDataSchema.parse(response.data) : [],
    };
  } catch (e) {
    return handleApiError(e);
  }
}
