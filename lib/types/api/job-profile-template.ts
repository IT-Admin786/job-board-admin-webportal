import { JobProfileTemplateFormValues } from "@/lib/schemas/template-management/job-profile-template";

export type JobProfileTemplatePutPayload = {
  jobProfileTemplateId: string;
  jobProfileTemplate: Partial<JobProfileTemplateFormValues>;
};
