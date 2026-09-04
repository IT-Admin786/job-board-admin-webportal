"use server";

import {
  School,
  schoolApiDataSchema,
  schoolApiSchema,
  SchoolData,
} from "@/lib/schemas/district-and-school/school";
import { SchoolFindParams } from "@/lib/types/api/school";
import { handleApiError } from "@/lib/utils";
import serverApi from "@/lib/utils/api/server-requests";

export async function getSchools(
  query: SchoolFindParams,
): Promise<ApiPaginationResponse<SchoolData>> {
  try {
    const response = await serverApi({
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

export async function getSchoolById(
  schoolId: string,
): Promise<ApiResponse<School>> {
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
