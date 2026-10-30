import { SelectOption } from "@/lib/types";
import {
  JobApplicationStatusEnum,
  JobContractTypeEnum,
  JobLocationTypeEnum,
  JobPayCycleEnum,
  JobScreeningQuestionInputTypeEnum,
  JobScreeningQuestionTemplateEnum,
  JobScreeningResponseTypeEnum,
  JobScreeningYesNoAnswerEnum,
  JobShowPayByEnum,
} from "@/lib/types/jobs-and-applications";
import { capitalize } from "@/lib/utils";

export const JOB_APPLICATION_STATUS_OPTIONS: SelectOption[] = [
  {
    value: JobApplicationStatusEnum.DRAFT,
    label: capitalize(JobApplicationStatusEnum.DRAFT),
  },
  {
    value: JobApplicationStatusEnum.APPLIED,
    label: capitalize(JobApplicationStatusEnum.APPLIED),
  },
  {
    value: JobApplicationStatusEnum.SHORTLISTED,
    label: capitalize(JobApplicationStatusEnum.SHORTLISTED),
  },
  {
    value: JobApplicationStatusEnum.HIRED,
    label: capitalize(JobApplicationStatusEnum.HIRED),
  },
  {
    value: JobApplicationStatusEnum.REJECTED,
    label: capitalize(JobApplicationStatusEnum.REJECTED),
  },
];

type JobContractTypeOption = {
  value: JobContractTypeEnum;
  label: string;
};
export const JOB_CONTRACT_TYPE_OPTIONS: JobContractTypeOption[] = [
  {
    value: JobContractTypeEnum.FULL_TIME,
    label: capitalize(JobContractTypeEnum.FULL_TIME).replace("_", " "),
  },
  {
    value: JobContractTypeEnum.PART_TIME,
    label: capitalize(JobContractTypeEnum.PART_TIME).replace("_", " "),
  },
  {
    value: JobContractTypeEnum.CONTRACT,
    label: capitalize(JobContractTypeEnum.CONTRACT),
  },
  {
    value: JobContractTypeEnum.TEMPORARY,
    label: capitalize(JobContractTypeEnum.TEMPORARY),
  },
  {
    value: JobContractTypeEnum.INTERNSHIP,
    label: capitalize(JobContractTypeEnum.INTERNSHIP),
  },
];

type JobLocationTypeOption = {
  value: JobLocationTypeEnum;
  label: string;
};
export const JOB_LOCATION_TYPE_OPTIONS: JobLocationTypeOption[] = [
  {
    value: JobLocationTypeEnum.REMOTE,
    label: capitalize(JobLocationTypeEnum.REMOTE),
  },
  {
    value: JobLocationTypeEnum.ON_SITE,
    label: capitalize(JobLocationTypeEnum.ON_SITE).replace("_", " "),
  },
  {
    value: JobLocationTypeEnum.HYBRID,
    label: capitalize(JobLocationTypeEnum.HYBRID),
  },
];

type JobPayCycleOption = {
  value: JobPayCycleEnum;
  label: string;
};
export const JOB_PAYMENT_CYCLE_OPTIONS: JobPayCycleOption[] = [
  { value: JobPayCycleEnum.HOURLY, label: capitalize(JobPayCycleEnum.HOURLY) },
  { value: JobPayCycleEnum.DAILY, label: capitalize(JobPayCycleEnum.DAILY) },
  { value: JobPayCycleEnum.WEEKLY, label: capitalize(JobPayCycleEnum.WEEKLY) },
  {
    value: JobPayCycleEnum.MONTHLY,
    label: capitalize(JobPayCycleEnum.MONTHLY),
  },
  { value: JobPayCycleEnum.YEARLY, label: capitalize(JobPayCycleEnum.YEARLY) },
];

type JobShowPayByOption = {
  value: JobShowPayByEnum;
  label: string;
};
export const JOB_SHOW_PAY_BY_OPTIONS: JobShowPayByOption[] = [
  {
    value: JobShowPayByEnum.HOURLY,
    label: capitalize(JobShowPayByEnum.HOURLY),
  },
  {
    value: JobShowPayByEnum.ANNUALLY,
    label: capitalize(JobShowPayByEnum.ANNUALLY),
  },
];

export const JOB_SCREENING_QUESTION_MAX_LENGTH = 200;

export const JOB_SCREENING_QUESTION_TEMPLATE_LABELS: Record<
  JobScreeningQuestionTemplateEnum,
  string
> = {
  [JobScreeningQuestionTemplateEnum.WORK_AUTHORIZATION]: "Work Authorization",
  [JobScreeningQuestionTemplateEnum.YEARS_OF_EXPERIENCE]: "Years of Experience",
  [JobScreeningQuestionTemplateEnum.EDUCATION_LEVEL]: "Education Level",
  [JobScreeningQuestionTemplateEnum.BACKGROUND_CHECK]: "Background Check",
  [JobScreeningQuestionTemplateEnum.DRIVERS_LICENSE]: "Driver's License",
  [JobScreeningQuestionTemplateEnum.LANGUAGE_PROFICIENCY]:
    "Language Proficiency",
  [JobScreeningQuestionTemplateEnum.CERTIFICATION]: "Certification / License",
  [JobScreeningQuestionTemplateEnum.CUSTOM]: "Custom Question",
};

export const JOB_SCREENING_RESPONSE_TYPE_LABELS: Record<
  JobScreeningResponseTypeEnum,
  string
> = {
  [JobScreeningResponseTypeEnum.YES_NO]: "Yes / No",
  [JobScreeningResponseTypeEnum.NUMERIC]: "Numeric",
  [JobScreeningResponseTypeEnum.RADIO]: "Radio",
  [JobScreeningResponseTypeEnum.CHECKBOX]: "Checkbox",
};

type JobScreeningResponseTypeOption = {
  value: JobScreeningResponseTypeEnum;
  label: string;
};
export const JOB_SCREENING_RESPONSE_TYPE_OPTIONS: JobScreeningResponseTypeOption[] =
  Object.values(JobScreeningResponseTypeEnum).map((value) => ({
    value,
    label: JOB_SCREENING_RESPONSE_TYPE_LABELS[value],
  }));

export const JOB_SCREENING_MIN_OPTIONS = 2;
export const JOB_SCREENING_MAX_OPTIONS = 10;
export const JOB_SCREENING_OPTION_MAX_LENGTH = 100;

type JobScreeningYesNoAnswerOption = {
  value: JobScreeningYesNoAnswerEnum;
  label: string;
};
export const JOB_SCREENING_YES_NO_ANSWER_OPTIONS: JobScreeningYesNoAnswerOption[] =
  [
    {
      value: JobScreeningYesNoAnswerEnum.YES,
      label: capitalize(JobScreeningYesNoAnswerEnum.YES),
    },
    {
      value: JobScreeningYesNoAnswerEnum.NO,
      label: capitalize(JobScreeningYesNoAnswerEnum.NO),
    },
  ];

export const JOB_SCREENING_EDUCATION_LEVEL_OPTIONS = [
  "High School Diploma",
  "Associate's Degree",
  "Bachelor's Degree",
  "Master's Degree",
  "Doctorate",
];

export const JOB_SCREENING_LANGUAGE_PROFICIENCY_OPTIONS = [
  "Basic",
  "Conversational",
  "Professional",
  "Fluent",
  "Native",
];

export const JOB_SCREENING_CERTIFICATION_OPTIONS = [
  "None",
  "Provisional / Initial",
  "Standard / Professional",
  "Advanced / Master",
];

export const JOB_SCREENING_OPTION_RESPONSE_TYPES = [
  JobScreeningResponseTypeEnum.RADIO,
  JobScreeningResponseTypeEnum.CHECKBOX,
];

export const JOB_SCREENING_QUESTION_TYPE_TEMPLATE_MAX_LENGTH = 255;
export const JOB_SCREENING_QUESTION_TYPE_OPTION_MAX_LENGTH = 255;

export const JOB_SCREENING_QUESTION_INPUT_TYPE_LABELS = Object.fromEntries(
  Object.values(JobScreeningQuestionInputTypeEnum).map((ipType) => [
    ipType,
    capitalize(ipType),
  ]),
);

type JobScreeningQuestionInputTypeOption = {
  value: JobScreeningQuestionInputTypeEnum;
  label: string;
};
export const JOB_SCREENING_QUESTION_INPUT_TYPE_OPTIONS: JobScreeningQuestionInputTypeOption[] =
  Object.values(JobScreeningQuestionInputTypeEnum).map((value) => ({
    value,
    label: JOB_SCREENING_QUESTION_INPUT_TYPE_LABELS[value],
  }));
