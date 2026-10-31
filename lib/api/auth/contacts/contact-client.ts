import {
  ApiContact,
  Contact,
  contactApiDataSchema,
  CreateUpdateContact,
} from "@/lib/schemas/auth/contact";
import { RequestMethod } from "@/lib/types/api";
import { ContactPutPayload } from "@/lib/types/api/contact";
import { handleApiError } from "@/lib/utils";
import { api } from "@/lib/utils/api/requests";

export async function createContact(
  contact: CreateUpdateContact,
): Promise<ApiResponse<Contact>> {
  try {
    const response = await api<CreateUpdateContact>({
      path: "/contacts",
      method: RequestMethod.POST,
      body: contact,
    });
    return response;
  } catch (e) {
    return handleApiError(e);
  }
}

export async function updateContact(
  payload: ContactPutPayload,
): Promise<ApiResponse<Contact>> {
  try {
    const response = await api<Partial<Contact>>({
      path: `/contacts/${payload.contactId}`,
      method: RequestMethod.PUT,
      body: { ...payload.contact },
    });

    return response;
  } catch (e) {
    return handleApiError(e);
  }
}

export async function deleteContact(
  contact: ApiContact,
): Promise<ApiResponse<ApiContact>> {
  try {
    const response = await api({
      path: `/contacts/${contact.contactId}`,
      method: RequestMethod.DELETE,
    });
    return response;
  } catch (e) {
    return handleApiError(e);
  }
}

export async function getContactsClient(
  query?: BaseApiQueryParams,
): Promise<ApiPaginationResponse<ApiContact[]>> {
  try {
    const response = await api({ path: "/contacts", query });

    return {
      ...response,
      data: response?.data ? contactApiDataSchema.parse(response.data) : [],
    };
  } catch (e) {
    return handleApiError(e);
  }
}
