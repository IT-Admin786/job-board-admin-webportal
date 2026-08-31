"use server";

import {
  addressApiDataSchema,
  AddressData,
} from "@/lib/schemas/district-and-school/address";
import { AddressFindParams } from "@/lib/types/api/address";
import { handleApiError } from "@/lib/utils";
import serverApi from "@/lib/utils/api/server-requests";

export async function getAddresses(
  query: AddressFindParams,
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
