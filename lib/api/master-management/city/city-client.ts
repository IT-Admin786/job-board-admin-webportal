import { CityFormValues } from "@/lib/schemas/master-management/city/city-schema";
import { RequestMethod } from "@/lib/types/api";
import { api } from "@/lib/utils/api/requests";

export async function createCity(
  payload: CityFormValues,
): Promise<ApiResponse<CityFormValues>> {
  try {
    return await api<CityFormValues>({
      path: "/cities",
      method: RequestMethod.POST,
      body: {
        name: payload.name,
        code: payload.code,
        stateId: payload.stateId,
      },
    });
  } catch {
    return {
      success: false,
      message: "Something went wrong",
    };
  }
}
