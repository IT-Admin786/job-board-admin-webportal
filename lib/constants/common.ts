import { cva } from "class-variance-authority";
import { LockKeyhole } from "lucide-react";

import { PathIcon, PathLabelKey, PathTree } from "@/lib/types/common";

export const PATH_LABELS = {
  MASTER_MANAGEMENT: "Master Management",
  HOME: "Home",
  COUNTRY: "Country",
  STATE: "State",
  CITY: "City",
  STAFF_AUTH: "Staff Auth",
  AUTH: "Auth",
  SIGN_IN: "Sign In",
  SYSTEM_CONFIG: "System Config",
  LANGUAGE: "Language",
  ROLE: "Role",
} as const;

export const PATHS = {
  HOME: "/",
  MASTER_MANAGEMENT: {
    COUNTRY: "/master-management/country",
    STATE: "/master-management/state",
    CITY: "/master-management/city",
    LANGUAGE: "/master-management/language",
  },
  STAFF_AUTH: {
    SIGN_IN: "/sign-in",
  },
  SYSTEM_CONFIG: "/system-config",
  AUTH: {
    ROLE: "/auth/role",
  },
} satisfies PathTree;

export const PATH_ICONS = {
  AUTH: LockKeyhole,
} satisfies PathIcon;

export const SIDEBAR_EXCLUDED_PATHS: PathLabelKey[] = ["STAFF_AUTH"];

export const FIELD_VARIANTS = cva(
  "group/field flex w-full gap-2 data-[invalid=true]:text-destructive",
  {
    variants: {
      orientation: {
        vertical: "flex-col *:w-full [&>.sr-only]:w-auto",
        horizontal:
          "flex-row justify-between items-center has-[>[data-slot=field-content]]:items-start *:data-[slot=field-label]:flex-auto has-[>[data-slot=field-content]]:[&>[role=checkbox],[role=radio]]:mt-px",
        responsive:
          "flex-col *:w-full @md/field-group:flex-row @md/field-group:items-center @md/field-group:*:w-auto @md/field-group:has-[>[data-slot=field-content]]:items-start @md/field-group:*:data-[slot=field-label]:flex-auto [&>.sr-only]:w-auto @md/field-group:has-[>[data-slot=field-content]]:[&>[role=checkbox],[role=radio]]:mt-px",
      },
    },
    defaultVariants: {
      orientation: "vertical",
    },
  },
);

export const DEFAULT_API_ERROR_MESSAGE = "Something went wrong";

export const DEFAULT_PAGE_LIMIT = 10;

export const PAGE_LIMIT_OPTIONS = [10, 20, 50, 100];
