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
  /** Heading the template is added under; none for the role overview. */
  heading?: string;
}

export interface SetSlugOptions {
  city?: string | null;
  state?: string | null;
  jobProfileName?: string;
}

export enum JobScreeningYesNoAnswerEnum {
  YES = "true",
  NO = "false",
}

export enum JobScreeningQuestionInputTypeEnum {
  BOOLEAN = "boolean",
  DATE = "date",
  NUMERIC = "numeric",
  RADIO = "radio",
  CHECKBOX = "checkbox",
}
