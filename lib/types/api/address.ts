import { AddressApiPayload } from "@/lib/schemas/district-and-school/address";

export type AddressPutPayload = {
  addressId: string;
  address: Partial<AddressApiPayload>;
};
