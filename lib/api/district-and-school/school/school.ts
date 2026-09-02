"use server";

import {
  schoolApiDataSchema,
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
