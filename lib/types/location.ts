import { ApiLocationAutocompleteAddress } from "@/lib/schemas/location";
import { SelectOption } from "@/lib/types/common";

export interface LocationSelectOption extends SelectOption {
  latitude: number;
  longitude: number;
  address?: ApiLocationAutocompleteAddress;
}

export interface LocationAddressFields {
  addressLine1: string;
  city: string;
  state: string;
  stateCode: string;
  country: string;
  countryCode: string;
  zipCode: string;
  latitude: number | null;
  longitude: number | null;
}

export type AddressAutofillFieldMap = Partial<
  Record<keyof LocationAddressFields, string>
>;
