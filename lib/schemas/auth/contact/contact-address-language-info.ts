import z from "zod";

import {
  ApiContactAddress,
  contactAddressDefaultValues,
  contactAddressSchema,
} from "@/lib/schemas/auth/contact-address";
import {
  ApiContactLanguage,
  contactLanguageDefaultValues,
  contactLanguageSchema,
} from "@/lib/schemas/auth/contact-language";
import { idSchema, uniqueValues } from "@/lib/schemas/common";
import { AllFields } from "@/lib/types";

export const contactAddressRowSchema = contactAddressSchema.extend({
  contactAddressId: idSchema({ required: false }),
});

export type ContactAddressRow = z.input<typeof contactAddressRowSchema>;

export const contactLanguageRowSchema = contactLanguageSchema.extend({
  contactLanguageId: idSchema({ required: false }),
});

export type ContactLanguageRow = z.input<typeof contactLanguageRowSchema>;

export const contactAddressLanguageInfoSchema = z.object({
  addresses: z
    .array(contactAddressRowSchema)
    .superRefine(
      uniqueValues<ContactAddressRow>(
        (address) => address.label,
        "label",
        "This label is already used by another address",
      ),
    ),
  languages: z
    .array(contactLanguageRowSchema)
    .superRefine(
      uniqueValues<ContactLanguageRow>(
        (language) => language.languageId,
        "languageId",
        "This language is already added",
      ),
    ),
});

export type ContactAddressLanguageInfo = z.input<
  typeof contactAddressLanguageInfoSchema
>;

export const getContactAddressRowDefaultValues = (
  contactId: string,
): ContactAddressRow => ({
  ...contactAddressDefaultValues,
  contactId,
});

export const getContactLanguageRowDefaultValues = (
  contactId: string,
): ContactLanguageRow => ({
  ...contactLanguageDefaultValues,
  contactId,
});

export const toContactAddressRow = (
  address: ApiContactAddress,
): AllFields<ContactAddressRow> => ({
  contactAddressId: address.contactAddressId,
  contactId: address.contactId,
  label: address.label,
  addressLine1: address.addressLine1,
  addressLine2: address.addressLine2,
  city: address.city,
  state: address.state,
  stateCode: address.stateCode,
  country: address.country,
  countryCode: address.countryCode,
  zipCode: address.zipCode,
  longitude: address.location?.coordinates[0] ?? null,
  latitude: address.location?.coordinates[1] ?? null,
});

export const toContactLanguageRow = (
  language: ApiContactLanguage,
): AllFields<ContactLanguageRow> => ({
  contactLanguageId: language.contactLanguageId,
  contactId: language.contactId,
  languageId: language.languageId,
  languageName: language.languageName,
  speakingAbility: language.speakingAbility,
  readingAbility: language.readingAbility,
  writingAbility: language.writingAbility,
});

export const getContactAddressLanguageInfoDefaultValues = (
  addresses: ApiContactAddress[] = [],
  languages: ApiContactLanguage[] = [],
): ContactAddressLanguageInfo => ({
  addresses: addresses.map(toContactAddressRow),
  languages: languages.map(toContactLanguageRow),
});
