import { PathLabelKey, PathTree } from "@/lib/types/common";

export const PATH_LABELS = {
  MASTER_MANAGEMENT: "Master Management",
  HOME: "Home",
  COUNTRY: "Country",
  STATE: "State",
  AUTH: "Auth",
  SIGN_IN: "Sign In",
  SYSTEM_CONFIG: "System Config",
} as const;

export const PATHS = {
  HOME: "/",
  MASTER_MANAGEMENT: {
    COUNTRY: "/master-management/country",
    STATE: "/master-management/state",
  },
  SYSTEM_CONFIG: "/system-config",
  AUTH: {
    SIGN_IN: "/sign-in",
  },
} satisfies PathTree;

export const SIDEBAR_EXCLUDED_PATHS: PathLabelKey[] = ["AUTH"];
