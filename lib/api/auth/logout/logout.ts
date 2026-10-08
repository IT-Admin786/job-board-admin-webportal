"use server";

import { cookies } from "next/headers";

import { RequestMethod } from "@/lib/types/api";
import { handleApiError } from "@/lib/utils";
import { api } from "@/lib/utils/api/requests";

export async function logoutStaff() {
  const cookieStore = await cookies();

  try {
    await api({
      path: "/auth/staff/logout",
      method: RequestMethod.POST,
      apiScope: "root",
    });
  } catch (e) {
    return handleApiError(e);
  }

  cookieStore.delete("staff_access_token");
  cookieStore.delete("staff_refresh_token");
  cookieStore.delete("Authentication");
  return true;
}
