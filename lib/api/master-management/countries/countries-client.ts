import { ApiCountry, Country } from "@/lib/schemas";
import { RequestMethod } from "@/lib/types/api/api";
import { CountryPutPayload } from "@/lib/types/api/country";
import { handleApiError } from "@/lib/utils";
import { api } from "@/lib/utils/api/requests";

export async function createCountry(
  payload: Country,
): Promise<ApiResponse<Country>> {
  try {
    return await api<Country>({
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

export async function updateCountry(
  payload: CountryPutPayload,
): Promise<ApiResponse<Country>> {
  try {
    const response = await api<Partial<Country>>({
      path: `/countries/${payload.countryId}`,
      method: RequestMethod.PUT,
      body: payload.country,
    });
    return response;
  } catch (e) {
    return handleApiError(e);
  }
}

export async function deleteCountry(
  country: ApiCountry,
): Promise<ApiResponse<ApiCountry>> {
  try {
    const response = await api<Country>({
      path: `/countries/${country.countryId}`,
      method: RequestMethod.DELETE,
    });
    return response;
  } catch (e) {
    return handleApiError(e);
  }
}

export async function activateCountry(
  countryId: number,
): Promise<ApiResponse<ApiCountry>> {
  try {
    const response = await api<Country>({
      path: `/countries/${countryId}/activate`,
      method: RequestMethod.PATCH,
    });
    return response;
  } catch (e) {
    return handleApiError(e);
  }
}

export async function deactivateCountry(
  countryId: number,
): Promise<ApiResponse<ApiCountry>> {
  try {
    const response = await api<Country>({
      path: `/countries/${countryId}/deactivate`,
      method: RequestMethod.PATCH,
    });
    return response;
  } catch (e) {
    return handleApiError(e);
  }
}
