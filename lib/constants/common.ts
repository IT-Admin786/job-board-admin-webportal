import { PathTree } from "@/lib/types/common";

export const PATHS = {
  HOME: "/",
  MASTER_MANAGEMENT: {
    COUNTRY: "/master-management/country",
    STATE: "/master-management/state",
  },
  AUTH: {
    SIGN_IN: "/sign-in",
  },
} satisfies PathTree;
