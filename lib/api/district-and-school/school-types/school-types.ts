"use server";

import {
  schoolTypeApiDataSchema,
  SchoolTypeData,
} from "@/lib/schemas/district-and-school/school-type";
import serverApi from "@/lib/utils/api/server-requests";

type GetSchoolTypesParams = {
  search?: string;
  page?: string;
  limit?: string;
};

export async function getSchoolTypes(
  query: GetSchoolTypesParams,
): Promise<ApiPaginationResponse<SchoolTypeData>> {
  try {
    const response = await serverApi({
      path: "/school-types",
      query,
    });

    return {
      ...response,
      data: response.data ? schoolTypeApiDataSchema.parse(response.data) : [],
    };
  } catch {
    return {
      success: false,
      message: "Something went wrong",
      data: [],
    };
  }
}
