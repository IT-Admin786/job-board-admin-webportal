import { ApiRole, Role } from "@/lib/schemas/auth/role";

export interface RoleApiResponse extends ApiResponse<ApiRole[]> {
  total: number;
}

export type RolePutPayload = {
  roleId: string;
  role: Partial<Role>;
};
