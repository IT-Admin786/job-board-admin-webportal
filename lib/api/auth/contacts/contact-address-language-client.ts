import {
  ContactAddressLanguageInfo,
  ContactAddressRow,
  ContactLanguageRow,
  toContactAddressRow,
  toContactLanguageRow,
} from "@/lib/schemas/auth/contact";
import {
  contactAddressApiDataSchema,
  contactAddressSchema,
} from "@/lib/schemas/auth/contact-address";
import {
  contactLanguageApiDataSchema,
  contactLanguageSchema,
} from "@/lib/schemas/auth/contact-language";
import { RequestMethod, SyncGroupResult } from "@/lib/types/api";
import { SyncContactStepPayload } from "@/lib/types/api/contact";
import { handleApiError } from "@/lib/utils";
import { combineSyncResults, syncList } from "@/lib/utils/api";
import { api } from "@/lib/utils/api/requests";

const contactAddressPayloadSchema = contactAddressSchema.omit({
  contactId: true,
});
const contactLanguagePayloadSchema = contactLanguageSchema.omit({
  contactId: true,
  languageName: true,
});

export async function upsertAddresses(
  contactId: string,
  addresses: ContactAddressRow[],
): Promise<ApiResponse<ContactAddressRow[]>> {
  try {
    const response = await api({
      path: "/contact-addresses/bulk",
      method: RequestMethod.PUT,
      body: {
        contactId,
        addresses: addresses.map((address) =>
          contactAddressPayloadSchema.parse(address),
        ),
      },
    });

    return {
      ...response,
      data: response?.data
        ? contactAddressApiDataSchema
            .parse(response.data)
            .map(toContactAddressRow)
        : undefined,
    };
  } catch (e) {
    return handleApiError(e);
  }
}

export async function deleteAddresses(
  contactId: string,
  contactAddressIds: string[],
): Promise<ApiResponse> {
  try {
    return await api({
      path: "/contact-addresses/bulk",
      method: RequestMethod.DELETE,
      body: { contactId, contactAddressIds },
    });
  } catch (e) {
    return handleApiError(e);
  }
}

export async function upsertLanguages(
  contactId: string,
  languages: ContactLanguageRow[],
): Promise<ApiResponse<ContactLanguageRow[]>> {
  try {
    const response = await api({
      path: "/contact-languages/bulk",
      method: RequestMethod.PUT,
      body: {
        contactId,
        languages: languages.map((language) =>
          contactLanguagePayloadSchema.parse(language),
        ),
      },
    });

    return {
      ...response,
      data: response?.data
        ? contactLanguageApiDataSchema
            .parse(response.data)
            .map(toContactLanguageRow)
        : undefined,
    };
  } catch (e) {
    return handleApiError(e);
  }
}

export async function deleteLanguages(
  contactId: string,
  contactLanguageIds: string[],
): Promise<ApiResponse> {
  try {
    return await api({
      path: "/contact-languages/bulk",
      method: RequestMethod.DELETE,
      body: { contactId, contactLanguageIds },
    });
  } catch (e) {
    return handleApiError(e);
  }
}

export async function syncContactAddressLanguageInfo({
  contactId,
  saved,
  current,
}: SyncContactStepPayload<ContactAddressLanguageInfo>): Promise<
  SyncGroupResult<ContactAddressLanguageInfo>
> {
  const [addresses, languages] = await Promise.all([
    syncList({
      saved: saved.addresses,
      current: current.addresses,
      getId: (item) => item.contactAddressId ?? undefined,
      toPayload: (item) => contactAddressPayloadSchema.parse(item),
      upsertMany: (items) => upsertAddresses(contactId, items),
      deleteMany: (ids) => deleteAddresses(contactId, ids),
    }),
    syncList({
      saved: saved.languages,
      current: current.languages,
      getId: (item) => item.contactLanguageId ?? undefined,
      toPayload: (item) => contactLanguagePayloadSchema.parse(item),
      upsertMany: (items) => upsertLanguages(contactId, items),
      deleteMany: (ids) => deleteLanguages(contactId, ids),
    }),
  ]);

  return combineSyncResults({ addresses, languages });
}
