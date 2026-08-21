import { Country } from "@/lib/schemas/master-management/country";

export type CountryPutPayload = {
  countryId: number;
  country: Partial<Country>;
};
