import z from "zod";

import { descriptionSchema, idSchema, nameSchema } from "@/lib/schemas/common";
import { jobApiSchema } from "@/lib/schemas/jobs-and-applications/jobs";
import { JobApplicationStatusEnum } from "@/lib/types/jobs-and-applications";

export const jobApplicationApiSchema = z.object({
  jobApplicationId: idSchema({ name: "Job Application" }),
  jobId: idSchema({ name: "Job" }),
  contactId: idSchema({ name: "Contact" }),
  firstName: nameSchema({ name: "First Name" }),
  middleName: nameSchema({ name: "Middle Name", required: false }),
  lastName: nameSchema({ name: "Last Name" }),
  primaryMobile: z.string(),
  coverLetter: z.string().nullish(),
  status: z.enum(JobApplicationStatusEnum),
  appliedAt: z.coerce.date().nullish(),
  reviewedAt: z.coerce.date().nullish(),
  remark: z.string().nullish(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  job: jobApiSchema.nullish(),
});

export const jobApplicationApiDataSchema = z.array(jobApplicationApiSchema);

export type ApiJobApplication = z.infer<typeof jobApplicationApiSchema>;

export const jobApplicationStatusUpdateSchema = z.object({
  status: z.enum(JobApplicationStatusEnum, "Invalid job application status"),
  remark: descriptionSchema({ name: "Remark", required: false }),
});

export type JobApplicationStatusUpdate = z.input<
  typeof jobApplicationStatusUpdateSchema
>;

export const jobApplicationStatusUpdateDefaultValues: Partial<JobApplicationStatusUpdate> =
  {
    remark: "",
  };
