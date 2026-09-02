import { SchoolFormValues } from "@/lib/schemas/district-and-school/school";

export type SchoolPutPayload = {
  schoolId: string;
  school: Partial<SchoolFormValues>;
};

export type SchoolFindParams = {
  search?: string;
  page?: string;
  limit?: string;
};
