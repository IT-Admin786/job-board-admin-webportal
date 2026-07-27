import { PathTree } from "@/lib/types/common";

export const PATHS = {
  HOME: {
    label: "Home",
    route: "/",
  },
  MASTER_MANAGEMENT: {
    COUNTRY: {
      label: "Country",
      route: "/master-management/country",
    },
    STATE: {
      label: "State",
      route: "/master-management/state",
    },
  },
  AUTH: {
    SIGN_IN: {
      label: "Sign In",
      route: "/sign-in",
    },
  },
} satisfies PathTree;

export enum SIDEBAR_ACCORDION_VALUES {
  MASTER_MANAGEMENT = "/master-management",
  HOME = "/",
}
