import { JobCategoryFormValues } from "@/lib/schemas/master-management/job-category";

export type JobCategoryPutPayload = {
  jobCategoryId: string;
  jobCategory: Partial<JobCategoryFormValues>;
};
