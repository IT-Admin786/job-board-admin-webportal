import { Route } from "next";

import { PATHS } from "@/lib/constants";

export function getSchoolUpdateLink(schoolId: string) {
  return PATHS.DISTRICT_AND_SCHOOL.SCHOOL_UPDATE.replace(
    ":id",
    schoolId,
  ) as Route;
}
