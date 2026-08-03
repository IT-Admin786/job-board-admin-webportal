import { PathLabelKey, PathTree } from "@/lib/types/common";

export const PATH_LABELS = {
  MASTER_MANAGEMENT: "Master Management",
  HOME: "Home",
  COUNTRY: "Country",
  STATE: "State",
  CITY: "City",
  AUTH: "Auth",
  SIGN_IN: "Sign In",
} as const;

export const PATHS = {
  HOME: "/",
  MASTER_MANAGEMENT: {
    COUNTRY: "/master-management/country",
    STATE: "/master-management/state",
    CITY: "/master-management/city",
  },
  AUTH: {
    SIGN_IN: "/sign-in",
  },
} satisfies PathTree;

export const SIDEBAR_EXCLUDED_PATHS: PathLabelKey[] = ["AUTH"];
