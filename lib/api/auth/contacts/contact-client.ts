import { ApiContact, Contact, CreateContact } from "@/lib/schemas/auth/contact";
import { RequestMethod } from "@/lib/types/api";
import { ContactPutPayload } from "@/lib/types/api/contact";
import { handleApiError } from "@/lib/utils";
import { api } from "@/lib/utils/api/requests";

export async function createContact(
  contact: Contact,
): Promise<ApiResponse<Contact>> {
  try {
    const { avatar: _avatar, status: _deactivated, ...payload } = contact;
    const response = await api<Partial<Omit<Contact, "avatar">>>({
      path: "/contacts",
      method: RequestMethod.POST,
      body: payload,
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
    const response = await api<Contact>({
      path: `/contacts/${contact.contactId}`,
      method: RequestMethod.DELETE,
    });
    return response;
  } catch (e) {
    return handleApiError(e);
  }
}
