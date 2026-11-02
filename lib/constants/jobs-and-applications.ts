import { SelectOption } from "@/lib/types";
import {
  JobApplicationStatusEnum,
  JobContractTypeEnum,
  JobLocationTypeEnum,
  JobPayCycleEnum,
  JobScreeningNumericMatchEnum,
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
  [JobScreeningResponseTypeEnum.RADIO]: "Choices (Single Select)",
  [JobScreeningResponseTypeEnum.CHECKBOX]: "Choices (Multi Select)",
};

export const JOB_SCREENING_RESPONSE_TYPE_DESCRIPTIONS: Record<
  JobScreeningResponseTypeEnum,
  string
> = {
  [JobScreeningResponseTypeEnum.YES_NO]:
    "Applicants answer Yes or No. Best for requirements such as a valid license or a background check.",
  [JobScreeningResponseTypeEnum.NUMERIC]:
    "Applicants type in a number. Best for things you can count, such as years of classroom experience.",
  [JobScreeningResponseTypeEnum.RADIO]:
    "Applicants pick one answer from a list you write. Best for things like the highest degree earned.",
  [JobScreeningResponseTypeEnum.CHECKBOX]:
    "Applicants pick every answer that applies from a list you write. Best for things like subjects they can teach.",
};

type JobScreeningResponseTypeOption = {
  value: JobScreeningResponseTypeEnum;
  label: string;
  description: string;
};
export const JOB_SCREENING_RESPONSE_TYPE_OPTIONS: JobScreeningResponseTypeOption[] =
  Object.values(JobScreeningResponseTypeEnum).map((value) => ({
    value,
    label: JOB_SCREENING_RESPONSE_TYPE_LABELS[value],
    description: JOB_SCREENING_RESPONSE_TYPE_DESCRIPTIONS[value],
  }));

export const JOB_SCREENING_NUMERIC_MATCH_OPTIONS = [
  {
    value: JobScreeningNumericMatchEnum.MINIMUM,
    label: "At least a minimum",
    description:
      "Applicants match when their number is the same as or higher than the minimum you set.",
  },
  {
    value: JobScreeningNumericMatchEnum.RANGE,
    label: "Within a range",
    description:
      "Applicants match when their number falls between the lowest and highest values you set.",
  },
];

export const JOB_SCREENING_DEAL_BREAKER_OPTIONS = [
  {
    value: JobScreeningYesNoAnswerEnum.YES,
    label: "Yes, it is a deal breaker",
    description:
      "Applicants must give the ideal answer to stay on the shortlist, no matter how they answer the other questions.",
  },
  {
    value: JobScreeningYesNoAnswerEnum.NO,
    label: "No, it is a preference",
    description:
      "A different answer lowers the applicant's score, but they can still be shortlisted.",
  },
];

export const JOB_POST_FORM_STEP_LABELS = [
  "Details",
  "Compensation",
  "Description",
  "Screening",
  "Review",
];

export const JOB_SCREENING_QUESTION_MODAL_STEPS = [
  {
    label: "Question",
    title: "Confirm the question",
    description:
      "This is the question applicants will read when they apply. Write it the way you would ask it in an interview: one clear question in plain words. If you started from a ready-made question, read it over and change the wording if you need to.",
  },
  {
    label: "Ideal Answer",
    title: "Set the ideal answer",
    description:
      "Tell us which answer you hope to see. Applicants who give the ideal answer are marked as a match for this question, and their overall score goes up.",
    isCustomDescriptionInTooltip: true,
    customDescription:
      "First choose how applicants will answer, then tell us which answer you hope to see. Applicants who give the ideal answer are marked as a match for this question, and their overall score goes up.",
  },
  {
    label: "Deal Breaker",
    title: "Decide if it is a deal breaker",
    isDescriptionInTooltip: true,
    description:
      "Decide how much this question counts. Review the summary below before you save. You can come back and edit the question at any time.",
  },
];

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
