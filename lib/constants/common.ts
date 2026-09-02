import { cva } from "class-variance-authority";
import { LockKeyhole } from "lucide-react";

import {
  PathIcon,
  PathLabelKey,
  PathTree,
  SelectOption,
  StatusEnum,
} from "@/lib/types/common";

export const PATH_LABELS = {
  MASTER_MANAGEMENT: "Master Management",
  DISTRICT_AND_SCHOOL: "District and School",
  ADDRESS: "Address",
  SCHOOLS: "Schools",
  SCHOOL_TYPES: "School Types",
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
  CONTACT_UPDATE: "Contact Edit",
  CONTACT_CREATE: "Contact Create",
  CONTACT_LIST: "Contact",
  MASTER: "Master",
  CERTIFICATION_AREA_TYPE: "Certification Area Type",
  CERTIFICATION_AREAS: "Certification Areas",
  JOB_CATEGORIES: "Job Categories",
} as const;

export const PATHS = {
  HOME: "/",
  MASTER_MANAGEMENT: {
    COUNTRY: "/master-management/country",
    STATE: "/master-management/state",
    CITY: "/master-management/city",
    LANGUAGE: "/master-management/language",
    MASTER: "/master-management/master",
    CERTIFICATION_AREA_TYPE: "/master-management/certification-area-type",
    CERTIFICATION_AREAS: "/master-management/certification-areas",
    SCHOOL_TYPES: "/master-management/school-types",
    JOB_CATEGORIES: "/master-management/job-categories",
  },
  DISTRICT_AND_SCHOOL: {
    ADDRESS: "/district-and-school/address",
    SCHOOLS: "/district-and-school/schools",
  },
  STAFF_AUTH: {
    SIGN_IN: "/sign-in",
  },
  SYSTEM_CONFIG: "/system-config",
  AUTH: {
    ROLE: "/auth/role",
    CONTACT_CREATE: "/auth/contact/create",
    CONTACT_UPDATE: "/auth/contact/:id/update",
    CONTACT_LIST: "/auth/contact",
  },
} satisfies PathTree;

export const PATH_ICONS = {
  AUTH: LockKeyhole,
} satisfies PathIcon;

export const SIDEBAR_EXCLUDED_PATHS: PathLabelKey[] = [
  "STAFF_AUTH",
  "CONTACT_UPDATE",
  "CONTACT_CREATE",
];

export const FIELD_VARIANTS = cva(
  "group/field flex w-full gap-2 data-[invalid=true]:text-destructive col-span-12 md:col-span-6 lg:col-span-4",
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

export enum DateFormat {
  DATE = "dd/MM/yyyy",
  DATE_TIME = "dd/MM/yyyy hh:mm a",
  TIME = "hh:mm a",
  DATE_IN_Y_M_D = "yyyy-MM-dd",
  ISO_DATE = "yyyy-MM-ddTHH:mm:ss.SSSZ",
  MONTH_YEAR = "MMM yyyy",
  LONG_DATE = "dd MMMM yyyy",
}

export const DEFAULT_API_ERROR_MESSAGE = "Something went wrong";

export const DEFAULT_PAGE_LIMIT = 10;

export const PAGE_LIMIT_OPTIONS = [10, 20, 50, 100];

export const STATUS_OPTIONS: SelectOption[] = [
  { value: StatusEnum.ACTIVE, label: "Active" },
  { value: StatusEnum.INACTIVE, label: "Inactive" },
  { value: StatusEnum.ALL, label: "All" },
];
