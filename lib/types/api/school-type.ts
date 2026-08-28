import { SchoolTypeFormValues } from "@/lib/schemas/district-and-school/school-type";

export type SchoolTypePutPayload = {
  schoolTypeId: string;
  schoolType: Partial<SchoolTypeFormValues>;
};
