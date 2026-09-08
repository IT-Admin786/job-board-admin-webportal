import { Route } from "next";

import { PATHS } from "@/lib/constants";

export function getStaffUpdateLink(staffId: string) {
  return PATHS.AUTH.STAFF_UPDATE.replace(":id", staffId) as Route;
}
