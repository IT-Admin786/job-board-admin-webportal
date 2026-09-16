import { JobBenefitTemplateFormValues } from "@/lib/schemas/template-management/job-benefit-template";

export type JobBenefitTemplatePutPayload = {
  jobBenefitTemplateId: string;
  jobBenefitTemplate: Partial<JobBenefitTemplateFormValues>;
};
