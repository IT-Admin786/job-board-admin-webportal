"use server";

import {
  certificationAreaApiDataSchema,
  CertificationAreaData,
} from "@/lib/schemas/master-management/certification-area";
import { handleApiError } from "@/lib/utils";
import serverApi from "@/lib/utils/api/server-requests";

type GetCertificationAreasParams = {
  search?: string;
  page?: string;
  limit?: string;
};

export async function getCertificationAreas(
  query: GetCertificationAreasParams,
): Promise<ApiPaginationResponse<CertificationAreaData>> {
  try {
    const response = await serverApi({
      path: "/certification-areas",
      query,
    });

    return {
      ...response,
      data: response.data
        ? certificationAreaApiDataSchema.parse(response.data)
        : [],
    };
  } catch (e) {
    return handleApiError(e);
  }
}
