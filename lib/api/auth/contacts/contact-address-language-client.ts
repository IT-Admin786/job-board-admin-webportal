import {
  combineSyncResults,
  SyncGroupResult,
  syncList,
} from "@/lib/api/common";
import {
  ContactAddressLanguageInfo,
  ContactAddressRow,
  ContactLanguageRow,
  toContactAddressRow,
  toContactLanguageRow,
} from "@/lib/schemas/auth/contact";
import { contactAddressApiDataSchema } from "@/lib/schemas/auth/contact-address";
import { contactLanguageApiDataSchema } from "@/lib/schemas/auth/contact-language";
import { AllFields } from "@/lib/types";
import { RequestMethod } from "@/lib/types/api";
import { SyncContactStepPayload } from "@/lib/types/api/contact";
import { handleApiError } from "@/lib/utils";
import { api } from "@/lib/utils/api/requests";

export const toContactAddressPayload = (
  address: ContactAddressRow,
): AllFields<ContactAddressRow, "contactId"> => ({
  contactAddressId: address.contactAddressId,
  label: address.label,
  addressLine1: address.addressLine1,
  addressLine2: address.addressLine2,
  city: address.city,
  state: address.state,
  stateCode: address.stateCode,
  country: address.country,
  // country_code is NOT NULL, so an empty one is left out
  // and the backend keeps its value or default.
  countryCode: address.countryCode || undefined,
  zipCode: address.zipCode,
  latitude: address.latitude ?? undefined,
  longitude: address.longitude ?? undefined,
});

export const toContactLanguagePayload = (
  language: ContactLanguageRow,
): AllFields<ContactLanguageRow, "contactId" | "languageName"> => ({
  contactLanguageId: language.contactLanguageId,
  languageId: language.languageId,
  speakingAbility: language.speakingAbility,
  readingAbility: language.readingAbility,
  writingAbility: language.writingAbility,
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
        addresses: addresses.map(toContactAddressPayload),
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
        languages: languages.map(toContactLanguagePayload),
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
      toPayload: toContactAddressPayload,
      upsertMany: (items) => upsertAddresses(contactId, items),
      deleteMany: (ids) => deleteAddresses(contactId, ids),
    }),
    syncList({
      saved: saved.languages,
      current: current.languages,
      getId: (item) => item.contactLanguageId ?? undefined,
      toPayload: toContactLanguagePayload,
      upsertMany: (items) => upsertLanguages(contactId, items),
      deleteMany: (ids) => deleteLanguages(contactId, ids),
    }),
  ]);

  return combineSyncResults({ addresses, languages });
}
