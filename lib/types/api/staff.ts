import { Staff } from "@/lib/schemas/auth/staff";

export type StaffPutPayload = {
  staffId: string;
  staff: Partial<Staff>;
};
