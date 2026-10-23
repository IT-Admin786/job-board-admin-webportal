import { useMemo } from "react";

import { getRoles } from "@/lib/api/auth/roles";
import { ApiRole } from "@/lib/schemas/auth/role";
import { SelectOption } from "@/lib/types";
import { useApiSelect } from "./use-api-select";

interface UseRoleProps {
  defaultRole?: ApiRole;
  includeAllOption?: boolean;
}

export const ALL_ROLES_OPTION: SelectOption = { value: "", label: "All" };

const toRoleOption = (role: ApiRole) => ({
  label: role.name,
  value: role.roleId,
});

export function useRoles({
  defaultRole,
  includeAllOption = false,
}: UseRoleProps = {}) {
  const roleSelect = useApiSelect<ApiRole>({
    queryKey: ["roles-for-select"],
    fetchFunction: getRoles,
    objectToSelectOption: toRoleOption,
    defaultItem: defaultRole,
  });

  const selectOptions = useMemo(
    () =>
      includeAllOption
        ? [ALL_ROLES_OPTION, ...roleSelect.selectOptions]
        : roleSelect.selectOptions,
    [includeAllOption, roleSelect.selectOptions],
  );

  return { ...roleSelect, selectOptions };
}
