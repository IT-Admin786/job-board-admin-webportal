import { CountryFormValues } from "@/lib/schemas";
import { RequestMethod } from "@/lib/types/api/api";
import { api } from "@/lib/utils/api/requests";

export async function createCountry(
  payload: CountryFormValues,
): Promise<ApiResponse<CountryFormValues>> {
  try {
    return await api<CountryFormValues>({
      path: "/countries",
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
