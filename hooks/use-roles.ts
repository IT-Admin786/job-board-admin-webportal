import { useQuery } from "@tanstack/react-query";

import { getRoles } from "@/lib/api/auth/roles";

export function useRoles() {
  const { data: rolesResponse } = useQuery({
    queryKey: ["roles-for-select"],
    queryFn: () => getRoles(),
  });

  return {
    roles: rolesResponse?.data ?? [],
  };
}
