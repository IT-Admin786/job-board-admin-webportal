import {
  Address,
  AddressFormValues,
} from "@/lib/schemas/district-and-school/address";
import { RequestMethod } from "@/lib/types/api";
import { AddressPutPayload } from "@/lib/types/api/address";
import { handleApiError } from "@/lib/utils";
import { api } from "@/lib/utils/api/requests";

export async function createAddress(
  payload: AddressFormValues,
): Promise<ApiResponse<AddressFormValues>> {
  try {
    return await api<AddressFormValues>({
      path: "/addresses",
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

export async function updateAddress(
  payload: AddressPutPayload,
): Promise<ApiResponse<AddressFormValues>> {
  try {
    const response = await api<Partial<AddressFormValues>>({
      path: `/addresses/${payload.addressId}`,
      method: RequestMethod.PUT,
      body: payload.address,
    });
    return response;
  } catch (e) {
    return handleApiError(e);
  }
}

export async function deleteAddress(
  address: Address,
): Promise<ApiResponse<Address>> {
  try {
    const response = await api<Address>({
      path: `/addresses/${address.addressId}`,
      method: RequestMethod.DELETE,
    });
    return response;
  } catch (e) {
    return handleApiError(e);
  }
}

export async function restoreAddress(
  addressId: string,
): Promise<ApiResponse<Address>> {
  try {
    const response = await api<Address>({
      path: `/addresses/${addressId}/restore`,
      method: RequestMethod.PATCH,
    });
    return response;
  } catch (e) {
    return handleApiError(e);
  }
}
