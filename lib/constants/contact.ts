import { ContactEmploymentHistoryRow } from "@/lib/schemas/auth/contact";
import {
  EducationLevel,
  EmailTypeEnum,
  Gender,
  LanguageAbility,
  MobileTypeEnum,
  SelectOption,
} from "@/lib/types";
import { AddressAutofillFieldMap } from "@/lib/types/location";

export const EMAIL_TYPE_OPTIONS: SelectOption[] = [
  { value: EmailTypeEnum.PERSONAL, label: "Personal" },
  { value: EmailTypeEnum.WORK, label: "Work" },
  { value: EmailTypeEnum.UNKNOWN, label: "Other" },
] as const;

export const MOBILE_TYPE_OPTIONS: SelectOption[] = [
  { value: MobileTypeEnum.PERSONAL, label: "Personal" },
  { value: MobileTypeEnum.WORK, label: "Work" },
  { value: MobileTypeEnum.UNKNOWN, label: "Other" },
] as const;

export const GENDER_OPTIONS: SelectOption[] = [
  { value: Gender.MALE, label: "Male" },
  { value: Gender.FEMALE, label: "Female" },
  { value: Gender.PREFER_NOT_TO_SAY, label: "Prefer not to say" },
] as const;

export const EDUCATION_LEVEL_OPTIONS: SelectOption[] = Object.values(
  EducationLevel,
).map((level) => ({ value: level, label: level }));

export const LANGUAGE_ABILITY_OPTIONS: SelectOption[] = Object.values(
  LanguageAbility,
).map((ability) => ({ value: ability, label: ability }));

export const EMPLOYER_ADDRESS_AUTOFILL_FIELD_MAP: AddressAutofillFieldMap = {
  addressLine1: "employerAddressLine1",
  city: "employerCity",
  state: "employerState",
  zipCode: "employerZipcode",
};

export const EMPLOYER_DETAIL_FIELDS = [
  "employerName",
  "employerEmail",
  "employerMobile",
  "employerAddressLine1",
  "employerAddressLine2",
  "employerCity",
  "employerState",
  "employerZipcode",
] as const satisfies (keyof ContactEmploymentHistoryRow)[];

export const SUPERVISOR_DETAIL_FIELDS = [
  "supervisorName",
  "supervisorEmail",
  "supervisorMobile",
] as const satisfies (keyof ContactEmploymentHistoryRow)[];

export enum ContactDetailTab {
  OVERVIEW = "overview",
  CONTACT_INFO = "contact-info",
  EDUCATION = "education",
  EXPERIENCE = "experience",
  ADDRESS_LANGUAGES = "address-languages",
}

// The backend caps page size at 100, which covers any one contact's list.
export const CONTACT_RELATED_LIST_LIMIT = "100";

export const CONTACT_EXPORT_FILTER_KEYS = ["search", "status", "roleId"];
