import { Route } from "next";

import { PATHS } from "@/lib/constants";

export function getContactDetailLink(contactId: string) {
  return PATHS.CONTACT.CONTACT_DETAIL.replace(":id", contactId) as Route;
}

export function getContactUpdateLink(contactId: string) {
  return PATHS.CONTACT.CONTACT_UPDATE.replace(":id", contactId) as Route;
}
