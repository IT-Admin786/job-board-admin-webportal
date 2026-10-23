import { ListSnapshot, syncList } from "@/lib/api/common";
import {
  ContactAddressRow,
  ContactLanguageRow,
  toContactAddressRow,
  toContactLanguageRow,
} from "@/lib/schemas/auth/contact";
import { contactAddressApiDataSchema } from "@/lib/schemas/auth/contact-address";
import { contactLanguageApiDataSchema } from "@/lib/schemas/auth/contact-language";
import { RequestMethod } from "@/lib/types/api";
import { handleApiError } from "@/lib/utils";
import { api } from "@/lib/utils/api/requests";

export interface SyncContactAddressLanguageInfoPayload {
  contactId: string;
  addresses: ListSnapshot<ContactAddressRow>;
  languages: ListSnapshot<ContactLanguageRow>;
}

export interface SyncContactAddressLanguageInfoResult {
  addresses: ListSnapshot<ContactAddressRow>;
  languages: ListSnapshot<ContactLanguageRow>;
  errors: string[];
}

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
        addresses: addresses.map((address) => ({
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
        })),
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
        languages: languages.map((language) => ({
          contactLanguageId: language.contactLanguageId,
          languageId: language.languageId,
          speakingAbility: language.speakingAbility,
          readingAbility: language.readingAbility,
          writingAbility: language.writingAbility,
        })),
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
  addresses,
  languages,
}: SyncContactAddressLanguageInfoPayload): Promise<SyncContactAddressLanguageInfoResult> {
  const [addressResult, languageResult] = await Promise.all([
    syncList<ContactAddressRow>({
      ...addresses,
      getId: (item) => item.contactAddressId ?? undefined,
      isChanged: (saved, current) =>
        saved.label !== current.label ||
        saved.addressLine1 !== current.addressLine1 ||
        saved.addressLine2 !== current.addressLine2 ||
        saved.city !== current.city ||
        saved.state !== current.state ||
        saved.stateCode !== current.stateCode ||
        saved.country !== current.country ||
        saved.countryCode !== current.countryCode ||
        saved.zipCode !== current.zipCode ||
        saved.latitude !== current.latitude ||
        saved.longitude !== current.longitude,
      upsertMany: (items) => upsertAddresses(contactId, items),
      deleteMany: (ids) => deleteAddresses(contactId, ids),
    }),
    syncList<ContactLanguageRow>({
      ...languages,
      getId: (item) => item.contactLanguageId ?? undefined,
      isChanged: (saved, current) =>
        saved.languageId !== current.languageId ||
        saved.speakingAbility !== current.speakingAbility ||
        saved.readingAbility !== current.readingAbility ||
        saved.writingAbility !== current.writingAbility,
      upsertMany: (items) => upsertLanguages(contactId, items),
      deleteMany: (ids) => deleteLanguages(contactId, ids),
    }),
  ]);

  return {
    addresses: {
      saved: addressResult.saved,
      current: addressResult.current,
    },
    languages: {
      saved: languageResult.saved,
      current: languageResult.current,
    },
    errors: [...addressResult.errors, ...languageResult.errors],
  };
}
