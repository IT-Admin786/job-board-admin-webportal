"use server";

import {
  certificationAreaTypeApiDataSchema,
  CertificationAreaTypeData,
} from "@/lib/schemas/master-management/certification-area-type";
import serverApi from "@/lib/utils/api/server-requests";

type GetCertificationAreaTypesParams = {
  search?: string;
  page?: string;
  limit?: string;
};

export async function getCertificationAreaTypes(
  query: GetCertificationAreaTypesParams,
): Promise<ApiPaginationResponse<CertificationAreaTypeData>> {
  try {
    const response = await serverApi({
      path: "/certification-area-types",
      query,
    });

    return {
      ...response,
      data: response.data
        ? certificationAreaTypeApiDataSchema.parse(response.data)
        : [],
    };
  } catch {
    return {
      success: false,
      message: "Something went wrong",
      data: [],
    };
  }
}
