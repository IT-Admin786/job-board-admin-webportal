import { SchoolFormValues } from "@/lib/schemas/district-and-school/school";

export type SchoolPutPayload = {
  schoolId: string;
  school: Partial<SchoolFormValues>;
};
