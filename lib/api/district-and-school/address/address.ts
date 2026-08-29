"use server";

import {
  addressApiDataSchema,
  AddressData,
} from "@/lib/schemas/district-and-school/address";
import { handleApiError } from "@/lib/utils";
import serverApi from "@/lib/utils/api/server-requests";

type GetAddressesParams = {
  search?: string;
  page?: string;
  limit?: string;
  countryId?: string;
  stateId?: string;
  cityId?: string;
  zipCode?: string;
};

export async function getAddresses(
  query: GetAddressesParams,
): Promise<ApiPaginationResponse<AddressData>> {
  try {
    const response = await serverApi({
      path: "/addresses",
      query,
    });

    return {
      ...response,
      data: response.data ? addressApiDataSchema.parse(response.data) : [],
    };
  } catch (e) {
    return handleApiError(e);
  }
}
