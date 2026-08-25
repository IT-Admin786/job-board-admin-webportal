import {
  benefitDataSchema,
  BenefitsData,
} from "@/lib/schemas/master-management/benefit/benefit-schema";
import { debugLog } from "@/lib/utils";
import serverApi from "@/lib/utils/api/server-requests";

interface BenefitDetailsParams {
  search?: string;
  page?: string;
  limit?: string;
}

export async function getBenefits({
  search,
  page,
  limit,
}: BenefitDetailsParams): Promise<ApiPaginationResponse<BenefitsData>> {
  try {
    const response = await serverApi({
      path: "/benefits",
      query: {
        search: search ?? "",
        page: page ?? "1",
        limit: limit ?? "10",
      },
    });
    return {
      ...response,
      data: response.data ? benefitDataSchema.parse(response.data) : [],
    };
  } catch (error) {
    debugLog.error(error);
    return {
      success: false,
      message: "Something went wrong",
      data: [],
    };
  }
}
