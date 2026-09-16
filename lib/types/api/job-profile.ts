import { JobProfileFormValues } from "@/lib/schemas/jobs-and-applications/job-profile";

export type JobProfilePutPayload = {
  jobProfileId: string;
  jobProfile: Partial<JobProfileFormValues>;
};
