import { AddressAutofillFieldMap } from "@/lib/types/location";

export const LOCATION_SEARCH_MIN_QUERY_LENGTH = 3;

export const LOCATION_SEARCH_RESULT_LIMIT = 5;

export const LOCATIONIQ_ATTRIBUTION_URL = "https://locationiq.com";

export const DEFAULT_ADDRESS_AUTOFILL_FIELD_MAP: AddressAutofillFieldMap = {
  addressLine1: "addressLine1",
  city: "city",
  state: "state",
  stateCode: "stateCode",
  country: "country",
  countryCode: "countryCode",
  zipCode: "zipCode",
  latitude: "latitude",
  longitude: "longitude",
};
