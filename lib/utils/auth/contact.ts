import { Route } from "next";

import { PATHS } from "@/lib/constants";

export function getContactUpdateLink(contactId: string) {
  return PATHS.AUTH.CONTACT_UPDATE.replace(":id", contactId) as Route;
}
