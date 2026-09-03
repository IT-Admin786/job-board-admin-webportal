import {
  ApiContact,
  Contact,
  contactApiDataSchema,
  CreateContact,
} from "@/lib/schemas/auth/contact";
import { RequestMethod } from "@/lib/types/api";
import { ContactPutPayload } from "@/lib/types/api/contact";
import { GetContactsParams } from "@/lib/types/auth/contact/contact";
import { handleApiError } from "@/lib/utils";
import { api } from "@/lib/utils/api/requests";

export async function createContact(
  contact: Contact,
): Promise<ApiResponse<Contact>> {
  try {
    const {
      avatar: _avatar,
      status: deactivated,
      password,
      ...payload
    } = contact;

    if (!password) {
      return {
        success: false,
        message: "Password is required",
      };
    }

    const response = await api<CreateContact>({
      path: "/contacts",
      method: RequestMethod.POST,
      body: { ...payload, deactivated, password },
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
    const {
      avatar: _avatar,
      status: deactivated,
      ...contact
    } = payload.contact;

    const response = await api<Partial<CreateContact>>({
      path: `/contacts/${payload.contactId}`,
      method: RequestMethod.PUT,
      body: { ...contact, deactivated },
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
  query?: GetContactsParams,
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
