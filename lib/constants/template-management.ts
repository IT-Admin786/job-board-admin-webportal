import { ApiJob } from "@/lib/schemas/jobs-and-applications";
import { SelectOption } from "@/lib/types/common";
import { JobProfileTemplateTypeEnum } from "@/lib/types/template-management/job-profile-template";

export const JOB_PROFILE_TEMPLATE_TYPE_OPTIONS: SelectOption[] = [
  { label: "Description", value: JobProfileTemplateTypeEnum.DESCRIPTION },
  {
    label: "Responsibilities",
    value: JobProfileTemplateTypeEnum.RESPONSIBILITIES,
  },
  { label: "Requirements", value: JobProfileTemplateTypeEnum.REQUIREMENTS },
  {
    label: "Preferred Qualifications",
    value: JobProfileTemplateTypeEnum.PREFERRED_QUALIFICATIONS,
  },
];

type JobPlaceholderFieldKeys = keyof Pick<
  ApiJob,
  | "title"
  | "slug"
  | "status"
  | "category"
  | "school"
  | "address"
  | "postedOn"
  | "expiresAt"
  | "noOfPositions"
  | "contractType"
  | "minPay"
  | "maxPay"
  | "expectedHours"
  | "showPayBy"
  | "paymentCycle"
>;

export const JOB_PLACEHOLDER_FIELDS: Record<JobPlaceholderFieldKeys, string> = {
  title: "Job Title",
  slug: "Job Slug",
  status: "Job Status",
  category: "Job Category",
  school: "School Name",
  address: "Address",
  postedOn: "Posted On",
  expiresAt: "Expiration Date",
  noOfPositions: "Number of Positions",
  contractType: "Contract Type",
  minPay: "Minimum Pay",
  maxPay: "Maximum Pay",
  expectedHours: "Expected Hours",
  showPayBy: "Pay By",
  paymentCycle: "Payment Cycle",
};
