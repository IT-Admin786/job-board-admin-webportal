import { ApiJob } from "@/lib/schemas/jobs-and-applications";
import {
  JobContractTypeEnum,
  JobPayCycleEnum,
  JobShowPayByEnum,
} from "@/lib/types/jobs-and-applications";
import { capitalize } from "@/lib/utils";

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

type JobTemplateFieldLabelKeys = keyof Omit<
  ApiJob,
  | "jobId"
  | "addressId"
  | "schoolId"
  | "jobCategoryId"
  | "jobProfileId"
  | "managerId"
  | "staffManagerId"
  | "doNotDisclosePay"
  | "status"
>;

export const JOB_TEMPLATE_FIELD_LABELS: Record<
  JobTemplateFieldLabelKeys,
  string
> = {
  title: "Job Title",
  slug: "Job Slug",
  description: "Job Description",
  requirements: "Requirements",
  responsibilities: "Responsibilities",
  preferredQualifications: "Preferred Qualifications",
  category: "Category",
  profile: "Job Profile",
  manager: "Manager",
  staffManager: "Staff Manager",
  workSchedule: "Work Schedule",
  locationType: "Location Type",
  expectedHours: "Expected Hours",
  expiresAt: "Expiration",
  maxPay: "Max Pay",
  minPay: "Min Pay",
  paymentCycle: "Payment Cycle",
  noOfPositions: "No. of Positions",
  postedOn: "Posted On",
  school: "School",
  contractType: "Contract Type",
  showPayBy: "Show Pay By",
  address: "Address",
  benefits: "Benefits",
};
