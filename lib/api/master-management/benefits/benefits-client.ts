import { BenefitFormValues } from "@/lib/schemas/master-management/benefit/benefit-schema";
import { RequestMethod } from "@/lib/types/api";
import { api } from "@/lib/utils/api/requests";

export async function createBenefit(
  payload: BenefitFormValues,
): Promise<ApiResponse<BenefitFormValues>> {
  try {
    return await api<BenefitFormValues>({
      path: "/benefits",
      method: RequestMethod.POST,
      body: payload,
    });
  } catch {
    return {
      success: false,
      message: "Something went wrong",
    };
  }
}
