"use server";

import {
  addressApiDataSchema,
  AddressData,
} from "@/lib/schemas/district-and-school/address";
import { AddressFindParams } from "@/lib/types/api/address";
import { debugLog, handleApiError } from "@/lib/utils";
import serverApi from "@/lib/utils/api/server-requests";

export async function getAddresses(
  query: AddressFindParams,
): Promise<ApiPaginationResponse<AddressData>> {
  try {
    const response = await serverApi({
      path: "/addresses",
      query,
    });
    debugLog.info("Address filter value address.ts :", response.data);

    return {
      ...response,
      data: response.data ? addressApiDataSchema.parse(response.data) : [],
    };
  } catch (e) {
    debugLog.info("error fetching addresses:", e);
    return handleApiError(e);
  }
}
