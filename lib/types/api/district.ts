import { DistrictFormValues } from "@/lib/schemas/district-and-school/district";

export type DistrictPutPayload = {
  districtId: string;
  district: Partial<DistrictFormValues>;
};

export type DistrictFindParams = {
  search?: string;
  page?: string;
  limit?: string;
};
