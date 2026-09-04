import z from "zod";

import { idSchema } from "@/lib/schemas/common";
import { JobStatusEnum } from "@/lib/types/jobs-and-applications";

const jobDetailsSchemaPlain = {
  managerId: idSchema({ name: "Manager ID", required: false }),
  staffManagerId: idSchema({ name: "Staff Manager ID" }),
  schoolId: idSchema({ name: "School ID" }),
  jobCategoryId: idSchema({ name: "Job Category ID" }),
  noOfPositions: z.number().nullish(),
  status: z.enum(JobStatusEnum).nullish(),
  expiresAt: z.date().nullish(),
  title: z.string().min(1, "Title is required"),
  locationType: z.string().nullish(),
  addressId: idSchema({ name: "Address ID" }),
};

export const jobDetailsSchema = z.object(jobDetailsSchemaPlain);

export type JobDetails = z.input<typeof jobDetailsSchema>;

const jobDescriptionSchemaPlain = {
  description: z.string().min(1, "Description is required"),
  responsibilities: z.string().nullish(),
  requirements: z.string().nullish(),
  benefits: z.string().nullish(),
  prefferedQualifications: z.string().nullish(),
  expectedHours: z.coerce.number().nullish(),
};
export const jobDescriptionSchema = z.object(jobDescriptionSchemaPlain);

export type JobDescription = z.input<typeof jobDescriptionSchema>;

const jobCompensationSchemaPlain = {
  contractType: z.string().nullish(),
  minPay: z.number().nullish(),
  maxPay: z.number().nullish(),
  showPayBy: z.string().nullish(),
  doNotDisclosePay: z.boolean().nullish(),
  paymentCycle: z.string().nullish(),
};

export const jobCompensationSchema = z.object(jobCompensationSchemaPlain);

export type JobCompensation = z.input<typeof jobCompensationSchema>;

export const jobSchema = z
  .object(jobDetailsSchemaPlain)
  .extend(jobDescriptionSchemaPlain)
  .extend(jobCompensationSchemaPlain);

export type Job = z.input<typeof jobSchema>;

export const jobApiSchema = jobSchema.extend({
  jobId: idSchema({ name: "Job ID" }),
  postedOn: z.date().nullish(),
  staffManagerId: idSchema({ name: "Job ID", required: false }),
  description: z.string().nullish(),
});

export const jobApiDataSchema = z.array(jobApiSchema);

export type ApiJob = z.infer<typeof jobApiSchema>;

export const jobDetailsDefaultValues: Partial<JobDetails> = {
  title: "",
};

export const jobCompensationDefaultValues: Partial<JobCompensation> = {
  contractType: "",
  minPay: 0,
  maxPay: 0,
  showPayBy: "",
  paymentCycle: "",
};
