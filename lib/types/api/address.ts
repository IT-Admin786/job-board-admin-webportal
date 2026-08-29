import { AddressFormValues } from "@/lib/schemas/district-and-school/address";

export type AddressPutPayload = {
  addressId: string;
  address: Partial<AddressFormValues>;
};

export type AddressFindParams = {
  search?: string;
  page?: string;
  limit?: string;
  countryId?: string;
  stateId?: string;
  cityId?: string;
  zipCode?: string;
};
