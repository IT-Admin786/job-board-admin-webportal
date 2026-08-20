"use server";

import {
  ApiContact,
  contactApiDataSchema,
  contactApiSchema,
} from "@/lib/schemas/auth/contact";
import { handleApiError } from "@/lib/utils";
import serverApi from "@/lib/utils/api/server-requests";

type GetContactsParams = {
  search?: string;
  page?: string;
  limit?: string;
  status?: string;
};

export async function getContacts(
  query: GetContactsParams,
): Promise<ApiPaginationResponse<ApiContact[]>> {
  try {
    const response = await serverApi({ path: "/contacts", query });

    return {
      ...response,
      data: response?.data ? contactApiDataSchema.parse(response.data) : [],
    };
  } catch (e) {
    return handleApiError(e);
  }
}

export async function getContact(
  contactId: string,
): Promise<ApiResponse<ApiContact>> {
  try {
    const response = await serverApi({ path: `/contacts/${contactId}` });

    return {
      ...response,
      data: response?.data ? contactApiSchema.parse(response.data) : undefined,
    };
  } catch (e) {
    return handleApiError(e);
  }
}
