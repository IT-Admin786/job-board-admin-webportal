import {
  BriefcaseBusiness,
  LayoutTemplate,
  LockKeyhole,
  School,
  Settings,
  SquarePen,
  UsersRound,
} from "lucide-react";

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
  DISTRICTS: "Districts",
  SCHOOL_CREATE: "School Create",
  SCHOOL_UPDATE: "School Edit",
  SCHOOL_TYPES: "School Types",
  HOME: "Home",
  STAFF_AUTH: "Staff Auth",
  AUTH: "Auth",
  SIGN_IN: "Sign In",
  SYSTEM_CONFIG: "System Config",
  JOBS_AND_APPLICATIONS: "Jobs & Applications",
  JOBS: "Job",
  JOB_CREATE: "Job Create",
  JOB_UPDATE: "Job Update",
  JOB_APPLICATIONS: "Job Applications",
  JOB_APPLICATION_DETAIL: "Job Application Detail",
  LANGUAGE: "Language",
  ROLE: "Role",
  STAFF_ROLE: "Staff Role",
  STAFF_UPDATE: "Staff Edit",
  STAFF_CREATE: "Staff Create",
  STAFF_LIST: "Staff",
  CONTACT: "Contacts",
  CONTACT_UPDATE: "Contact Edit",
  CONTACT_CREATE: "Contact Create",
  CONTACT_DETAIL: "Contact Detail",
  CONTACT_LIST: "Contact",
  MASTER: "Master",
  CERTIFICATION_AREA_TYPE: "Certification Area Type",
  CERTIFICATION_AREAS: "Certification Areas",
  JOB_CATEGORIES: "Job Categories",
  MEDIA: "Media",
  BLOG_MANAGEMENT: "Blog Management",
  BLOGS: "Blogs",
  BLOG_CREATE: "Blog Create",
  BLOG_UPDATE: "Blog Update",
  BLOG_COMMENTS: "Comments",
  BLOG_COMMENT_DETAIL: "Comment Detail",
  TAGS: "Tags",
  JOB_PROFILES: "Job Profiles",
  JOB_SCREENING_QUESTION_TYPES: "Question Types",
  JOB_SCREENING_QUESTION_TYPE_OPTIONS: "Question Type Options",
  TEMPLATE_MANAGEMENT: "Template Manager",
  JOB_PROFILE_TEMPLATES: "Job Profile Templates",
  JOB_PROFILE_TEMPLATE_CREATE: "Job Profile Template Create",
  JOB_PROFILE_TEMPLATE_UPDATE: "Job Profile Template Update",
  JOB_BENEFIT_TEMPLATES: "Job Benefit Templates",
  JOB_BENEFIT_TEMPLATE_CREATE: "Job Benefit Template Create",
  JOB_BENEFIT_TEMPLATE_UPDATE: "Job Benefit Template Update",
  EMAIL_TEMPLATES: "Email Templates",
  EMAIL_TEMPLATE_CREATE: "Email Template Create",
  EMAIL_TEMPLATE_UPDATE: "Email Template Update",
  JOB_SCREENING_QUESTION_TEMPLATES: "Screening Question Templates",
  JOB_SCREENING_QUESTION_TEMPLATE_GROUPS: "Screening Question Groups",
  JOB_SCREENING_QUESTION_TEMPLATE_GROUP_CREATE:
    "Screening Question Group Create",
  JOB_SCREENING_QUESTION_TEMPLATE_GROUP_UPDATE:
    "Screening Question Group Update",
} as const;

export const PATHS = {
  HOME: "/",
  MASTER_MANAGEMENT: {
    LANGUAGE: "/master-management/language",
    MASTER: "/master-management/master",
    CERTIFICATION_AREA_TYPE: "/master-management/certification-area-type",
    CERTIFICATION_AREAS: "/master-management/certification-areas",
    SCHOOL_TYPES: "/master-management/school-types",
    JOB_CATEGORIES: "/master-management/job-categories",
    MEDIA: "/master-management/media",
  },
  DISTRICT_AND_SCHOOL: {
    ADDRESS: "/district-and-school/address",
    SCHOOLS: "/district-and-school/schools",
    DISTRICTS: "/district-and-school/districts",
    SCHOOL_CREATE: "/district-and-school/schools/create",
    SCHOOL_UPDATE: "/district-and-school/schools/:id/update",
  },
  STAFF_AUTH: {
    SIGN_IN: "/sign-in",
  },
  AUTH: {
    ROLE: "/auth/role",
    STAFF_ROLE: "/auth/staff-role",
    STAFF_CREATE: "/auth/staff/create",
    STAFF_UPDATE: "/auth/staff/:id/update",
    STAFF_LIST: "/auth/staff",
  },
  CONTACT: {
    CONTACT_CREATE: "/contacts/create",
    CONTACT_UPDATE: "/contacts/:id/update",
    CONTACT_DETAIL: "/contacts/:id",
    CONTACT_LIST: "/contacts",
  },
  JOBS_AND_APPLICATIONS: {
    JOBS: "/jobs",
    JOB_CREATE: "/jobs/create",
    JOB_UPDATE: "/jobs/:id/update",
    JOB_PROFILES: "/job-profiles",
    JOB_SCREENING_QUESTION_TYPES: "/job-screening-question-types",
    JOB_SCREENING_QUESTION_TYPE_OPTIONS: "/job-screening-question-type-options",
    JOB_APPLICATIONS: "/job-applications",
    JOB_APPLICATION_DETAIL: "/job-applications/:id",
  },
  SYSTEM_CONFIG: "/system-config",
  BLOG_MANAGEMENT: {
    BLOGS: "/blogs",
    BLOG_CREATE: "/blogs/create",
    BLOG_UPDATE: "/blogs/:id/update",
    BLOG_COMMENTS: "/blogs/:id/comments",
    BLOG_COMMENT_DETAIL: "/blogs/:id/comments/:commentId",
    TAGS: "/tags",
  },
  TEMPLATE_MANAGEMENT: {
    JOB_PROFILE_TEMPLATES: "/template-management/job-profile-templates",
    JOB_PROFILE_TEMPLATE_CREATE:
      "/template-management/job-profile-templates/create",
    JOB_PROFILE_TEMPLATE_UPDATE:
      "/template-management/job-profile-templates/:id/update",
    JOB_BENEFIT_TEMPLATES: "/template-management/job-benefit-templates",
    JOB_BENEFIT_TEMPLATE_CREATE:
      "/template-management/job-benefit-templates/create",
    JOB_BENEFIT_TEMPLATE_UPDATE:
      "/template-management/job-benefit-templates/:id/update",
    EMAIL_TEMPLATES: "/template-management/email-template",
    EMAIL_TEMPLATE_CREATE: "/template-management/email-template/create",
    EMAIL_TEMPLATE_UPDATE: "/template-management/email-template/:id/update",
    JOB_SCREENING_QUESTION_TEMPLATES:
      "/template-management/job-screening-question-templates",
    JOB_SCREENING_QUESTION_TEMPLATE_GROUPS:
      "/template-management/job-screening-question-template-groups",
    JOB_SCREENING_QUESTION_TEMPLATE_GROUP_CREATE:
      "/template-management/job-screening-question-template-groups/create",
    JOB_SCREENING_QUESTION_TEMPLATE_GROUP_UPDATE:
      "/template-management/job-screening-question-template-groups/:id/update",
  },
} satisfies PathTree;

export const PATH_ICONS = {
  AUTH: LockKeyhole,
  SYSTEM_CONFIG: Settings,
  JOBS_AND_APPLICATIONS: BriefcaseBusiness,
  DISTRICT_AND_SCHOOL: School,
  TEMPLATE_MANAGEMENT: LayoutTemplate,
  BLOG_MANAGEMENT: SquarePen,
  CONTACT: UsersRound,
} satisfies PathIcon;

export const SIDEBAR_EXCLUDED_PATHS: PathLabelKey[] = [
  "STAFF_AUTH",
  "CONTACT_UPDATE",
  "CONTACT_CREATE",
  "CONTACT_DETAIL",
  "JOB_CREATE",
  "JOB_UPDATE",
  "JOB_APPLICATION_DETAIL",
  "SCHOOL_CREATE",
  "SCHOOL_UPDATE",
  "STAFF_CREATE",
  "STAFF_UPDATE",
  "JOB_PROFILE_TEMPLATE_CREATE",
  "JOB_PROFILE_TEMPLATE_UPDATE",
  "JOB_BENEFIT_TEMPLATE_CREATE",
  "JOB_BENEFIT_TEMPLATE_UPDATE",
  "EMAIL_TEMPLATE_CREATE",
  "EMAIL_TEMPLATE_UPDATE",
  "JOB_SCREENING_QUESTION_TEMPLATE_GROUP_CREATE",
  "JOB_SCREENING_QUESTION_TEMPLATE_GROUP_UPDATE",
  "BLOG_CREATE",
  "BLOG_UPDATE",
  "BLOG_COMMENTS",
  "BLOG_COMMENT_DETAIL",
];

export enum DateFormat {
  DATE = "MM/dd/yyyy",
  DATE_TIME = "MM/dd/yyyy hh:mm a",
  TIME = "hh:mm a",
  DATE_IN_Y_M_D = "yyyy-MM-dd",
  ISO_DATE = "yyyy-MM-ddTHH:mm:ss.SSSZ",
  MONTH_YEAR = "MMM yyyy",
  LONG_DATE = "dd MMMM yyyy",
}

export const DEFAULT_API_ERROR_MESSAGE = "Something went wrong";

export const UNAUTHORIZED_STATUS_CODE = 401;

export const DEFAULT_PAGE_LIMIT = 10;

export const BLOG_EXCERPT_MAX_LENGTH = 240;

export const PAGE_LIMIT_OPTIONS = [10, 20, 50, 100];

export enum FileSizeUnit {
  BYTE = "B",
  KILOBYTE = "KB",
  MEGABYTE = "MB",
  GIGABYTE = "GB",
}

export const BYTES_PER_KILOBYTE = 1024;

export const YOUTUBE_EMBED_BASE_URL = "https://www.youtube-nocookie.com/embed/";

export const YOUTUBE_SHORT_LINK_HOST = "youtu.be";

export const YOUTUBE_HOSTS = ["youtube.com", "youtube-nocookie.com"];

export const YOUTUBE_VIDEO_PATH_PREFIXES = ["embed", "shorts", "live", "v"];

export const YOUTUBE_BRAND_COLORS = {
  RED: "#FF0000",
  WHITE: "#FFFFFF",
} as const;

export const YOUTUBE_IFRAME_ALLOW =
  "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";

export const STATUS_OPTIONS: SelectOption[] = [
  { value: StatusEnum.ACTIVE, label: "Active" },
  { value: StatusEnum.INACTIVE, label: "Inactive" },
  { value: StatusEnum.ALL, label: "All" },
];

export const SLUG_STOP_WORDS = new Set([
  "a",
  "an",
  "the",
  "and",
  "or",
  "of",
  "in",
  "on",
  "at",
  "to",
  "for",
  "with",
  "by",
]);
