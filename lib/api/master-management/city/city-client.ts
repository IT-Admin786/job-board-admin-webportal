import {
  City,
  CityFormValues,
  CityPutPayload,
} from "@/lib/schemas/master-management/city/city-schema";
import { RequestMethod } from "@/lib/types/api";
import { handleApiError } from "@/lib/utils";
import { api } from "@/lib/utils/api/requests";

export async function createCity(
  payload: CityFormValues,
): Promise<ApiResponse<CityFormValues>> {
  try {
    return await api<CityFormValues>({
      path: "/cities",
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

export async function updateCity(
  payload: CityPutPayload,
): Promise<ApiResponse<CityFormValues>> {
  try {
    const response = await api<Partial<CityFormValues>>({
      path: `/cities/${payload.cityId}`,
      method: RequestMethod.PUT,
      body: payload.city,
    });
    return response;
  } catch (e) {
    return handleApiError(e);
  }
}

export async function deleteCity(city: City): Promise<ApiResponse<City>> {
  try {
    const response = await api<City>({
      path: `/cities/${city.cityId}`,
      method: RequestMethod.DELETE,
    });
    return response;
  } catch (e) {
    return handleApiError(e);
  }
}

export async function activateCity(cityId: number): Promise<ApiResponse<City>> {
  try {
    const response = await api<City>({
      path: `/cities/${cityId}/activate`,
      method: RequestMethod.PATCH,
    });
    return response;
  } catch (e) {
    return handleApiError(e);
  }
}

export async function deactivateCity(
  cityId: number,
): Promise<ApiResponse<City>> {
  try {
    const response = await api<City>({
      path: `/cities/${cityId}/deactivate`,
      method: RequestMethod.PATCH,
    });
    return response;
  } catch (e) {
    return handleApiError(e);
  }
}
