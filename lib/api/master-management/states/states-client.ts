import { StateFormValues } from "@/lib/schemas";
import { RequestMethod } from "@/lib/types/api/api";
import { api } from "@/lib/utils/api/requests";

export async function createState(
  payload: StateFormValues,
): Promise<ApiResponse<StateFormValues>> {
  try {
    return await api<StateFormValues>({
      path: "/states",
      method: RequestMethod.POST,
      body: {
        name: payload.name,
        code: payload.code,
        countryId: payload.countryId,
      },
    });
  } catch {
    return {
      success: false,
      message: "Something went wrong",
    };
  }
}
