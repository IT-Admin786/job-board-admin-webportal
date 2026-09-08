import { StaffRole } from "@/lib/schemas/auth/staff-role";

export type StaffRolePutPayload = {
  staffRoleId: string;
  staffRole: Partial<StaffRole>;
};
