import { Role } from "@/lib/schemas/auth/role";

export type RolePutPayload = {
  roleId: string;
  role: Partial<Role>;
};
