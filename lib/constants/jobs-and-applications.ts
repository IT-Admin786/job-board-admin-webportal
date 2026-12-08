import { SelectOption } from "@/lib/types";
import {
  JobApplicationStatusEnum,
  JobContractTypeEnum,
  JobLocationTypeEnum,
  JobPayCycleEnum,
  JobScreeningQuestionInputTypeEnum,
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
      label: "YES",
    },
    {
      value: JobScreeningYesNoAnswerEnum.NO,
      label: "No",
    },
  ];

export const JOB_SCREENING_OPTION_RESPONSE_TYPES = [
  JobScreeningQuestionInputTypeEnum.RADIO,
  JobScreeningQuestionInputTypeEnum.CHECKBOX,
];

export const JOB_SCREENING_QUESTIONS_FETCH_LIMIT = "100";
export const SCREENING_QUESTION_OPTIONS_FETCH_LIMIT = "1000";
export const JOB_SCREENING_QUESTION_PLACEHOLDER_REGEX = /\{[^}]*\}/;

export const JOB_SCREENING_QUESTION_INPUT_TYPE_LABELS = Object.fromEntries(
  Object.entries(JobScreeningQuestionInputTypeEnum).map(([key, value]) => [
    value,
    capitalize(key.toLowerCase()),
  ]),
);

type JobScreeningQuestionInputTypeOption = {
  value: JobScreeningQuestionInputTypeEnum;
  label: string;
};
const SELECTABLE_JOB_SCREENING_QUESTION_INPUT_TYPES = [
  JobScreeningQuestionInputTypeEnum.BOOLEAN,
  JobScreeningQuestionInputTypeEnum.NUMERIC,
  JobScreeningQuestionInputTypeEnum.RADIO,
  JobScreeningQuestionInputTypeEnum.CHECKBOX,
];

export const JOB_SCREENING_QUESTION_INPUT_TYPE_OPTIONS: JobScreeningQuestionInputTypeOption[] =
  SELECTABLE_JOB_SCREENING_QUESTION_INPUT_TYPES.map((value) => ({
    value,
    label: JOB_SCREENING_QUESTION_INPUT_TYPE_LABELS[value],
  }));
