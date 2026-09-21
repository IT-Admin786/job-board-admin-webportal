import { SelectOption } from "@/lib/types";

export enum JobStatusEnum {
  PENDING = "pending",
  OPEN = "open",
  ClOSED = "closed",
  PAUSED = "paused",
}

export enum JobApplicationStatusEnum {
  DRAFT = "draft",
  APPLIED = "applied",
  SHORTLISTED = "shortlisted",
  HIRED = "hired",
  REJECTED = "rejected",
}

export const JobApplicationStatusFilterEnum = {
  ...JobApplicationStatusEnum,
  ALL: "all",
} as const;

export type JobApplicationStatusFilter =
  (typeof JobApplicationStatusFilterEnum)[keyof typeof JobApplicationStatusFilterEnum];

export enum JobLocationTypeEnum {
  REMOTE = "remote",
  ON_SITE = "on_site",
  HYBRID = "hybrid",
}

export enum JobContractTypeEnum {
  FULL_TIME = "full_time",
  PART_TIME = "part_time",
  CONTRACT = "contract",
  TEMPORARY = "temporary",
  INTERNSHIP = "internship",
}

export enum JobPayCycleEnum {
  HOURLY = "hourly",
  DAILY = "daily",
  WEEKLY = "weekly",
  MONTHLY = "monthly",
  YEARLY = "yearly",
}

export enum JobShowPayByEnum {
  HOURLY = "hourly",
  ANNUALLY = "annually",
}

export interface JobTemplateSelectOption extends SelectOption {
  content: string;
}

export interface JobProfileTemplateSelectOptions {
  description: JobTemplateSelectOption[];
  responsibilities: JobTemplateSelectOption[];
  requirements: JobTemplateSelectOption[];
  preferredQualifications: JobTemplateSelectOption[];
}

export interface SetSlugOptions {
  city?: string | null;
  state?: string | null;
  jobProfileName?: string;
}
