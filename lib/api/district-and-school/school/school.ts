"use server";

import {
  ApiSchool,
  schoolApiDataSchema,
  schoolApiSchema,
} from "@/lib/schemas/district-and-school/school";
import { debugLog, handleApiError } from "@/lib/utils";
import serverApi from "@/lib/utils/api/server-requests";

export async function getSchools(
  query: BaseApiQueryParams,
): Promise<ApiPaginationResponse<ApiSchool[]>> {
  try {
    const response = await serverApi({
      path: "/schools",
      query,
    });
    debugLog.info(response.data);
    return {
      ...response,
      data: response.data ? schoolApiDataSchema.parse(response.data) : [],
    };
  } catch (e) {
    return handleApiError(e);
  }
}

export async function getSchoolById(
  schoolId: string,
): Promise<ApiResponse<ApiSchool>> {
  try {
    const response = await serverApi({
      path: `/schools/${schoolId}`,
    });

    return {
      ...response,
      data: response.data ? schoolApiSchema.parse(response.data) : undefined,
    };
  } catch (e) {
    return handleApiError(e);
  }
}
