import { useMemo } from "react";

import { getRoles } from "@/lib/api/auth/roles";
import { ALL_ROLES_OPTION } from "@/lib/constants";
import { ApiRole } from "@/lib/schemas/auth/role";
import { useApiSelect } from "./use-api-select";

interface UseRoleProps {
  defaultRole?: ApiRole;
  includeAllOption?: boolean;
}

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
