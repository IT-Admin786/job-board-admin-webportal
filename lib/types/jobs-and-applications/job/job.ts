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

export enum JobScreeningQuestionTemplateEnum {
  WORK_AUTHORIZATION = "work_authorization",
  YEARS_OF_EXPERIENCE = "years_of_experience",
  EDUCATION_LEVEL = "education_level",
  BACKGROUND_CHECK = "background_check",
  DRIVERS_LICENSE = "drivers_license",
  LANGUAGE_PROFICIENCY = "language_proficiency",
  CERTIFICATION = "certification",
  CUSTOM = "custom",
}

export enum JobScreeningResponseTypeEnum {
  YES_NO = "yes_no",
  NUMERIC = "numeric",
  RADIO = "radio",
  CHECKBOX = "checkbox",
}

export enum JobScreeningYesNoAnswerEnum {
  YES = "yes",
  NO = "no",
}

export enum JobScreeningNumericMatchEnum {
  MINIMUM = "minimum",
  RANGE = "range",
}

export enum JobScreeningQuestionInputTypeEnum {
  BOOLEAN = "boolean",
  DATE = "date",
  NUMERIC = "numeric",
  RADIO = "radio",
  CHECKBOX = "checkbox",
}
