import { JobApplicationStatusUpdate } from "@/lib/schemas/jobs-and-applications/job-application";

export type JobApplicationQueryParams = BaseApiQueryParams & {
  jobId?: string;
  contactId?: string;
};

export type JobApplicationStatusUpdatePayload = {
  jobApplicationId: string;
  jobApplication: JobApplicationStatusUpdate;
};
