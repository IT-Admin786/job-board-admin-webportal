import { SelectOption } from "@/lib/types";
import {
  JobApplicationStatusEnum,
  JobContractTypeEnum,
  JobLocationTypeEnum,
  JobPayCycleEnum,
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
