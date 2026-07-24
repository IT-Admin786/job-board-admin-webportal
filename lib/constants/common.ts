import type { Route } from "next";

export const PATHS = {
  HOME: "/",
  MASTER_MANAGEMENT: {
    COUNTRY: "/master-management/country",
    STATE: "/master-management/state",
  },
} satisfies Record<string, Route | Record<string, Route>>;
