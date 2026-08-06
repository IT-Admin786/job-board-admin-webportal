"use server";

import { Route } from "next";
import { revalidatePath } from "next/cache";

export async function revalPath(path: Route) {
  return revalidatePath(path);
}
