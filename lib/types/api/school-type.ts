import { SchoolTypeFormValues } from "@/lib/schemas/master-management/school-type";

export type SchoolTypePutPayload = {
  schoolTypeId: string;
  schoolType: Partial<SchoolTypeFormValues>;
};
