import {
  ApiSchool,
  schoolApiDataSchema,
} from "@/lib/schemas/district-and-school/school-schema";
import { handleApiError } from "@/lib/utils";
import { api } from "@/lib/utils/api/requests";

type GetSchoolClientParams = {
  search?: string;
  page?: string;
  limit?: string;
  status?: string;
};

export async function getSchoolsClient(
  query: GetSchoolClientParams,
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
