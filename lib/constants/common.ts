import type { Route } from "next";

export const PATHS = {
  HOME: "/",
  MASTER_MANAGEMENT: {
    COUNTRY: "/master-management/country",
  },
} satisfies Record<string, Route | Record<string, Route>>;
