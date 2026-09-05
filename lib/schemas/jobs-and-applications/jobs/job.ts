import z from "zod";

import { htmlSchema, idSchema } from "@/lib/schemas/common";
import { jobCategoryApiSchema } from "@/lib/schemas/master-management";
import {
  JobPayCycleEnum,
  JobShowPayByEnum,
  JobStatusEnum,
} from "@/lib/types/jobs-and-applications";

const jobDetailsSchemaPlain = {
  managerId: idSchema({ name: "Manager", required: false }),
  staffManagerId: idSchema({ name: "Staff Manager" }),
  schoolId: idSchema({ name: "School" }),
  jobCategoryId: idSchema({ name: "Job Category" }),
  noOfPositions: z.number().nullish(),
  status: z.enum(JobStatusEnum).nullish(),
  expiresAt: z.date().nullish(),
  title: z.string().min(1, "Title is required"),
  locationType: z.string().nullish(),
  addressId: idSchema({ name: "Address" }),
};

export const jobDetailsSchema = z.object(jobDetailsSchemaPlain);

export type JobDetails = z.input<typeof jobDetailsSchema>;

const jobDescriptionSchemaPlain = {
  description: htmlSchema({ name: "Description", required: true }),
  responsibilities: htmlSchema({ required: false }),
  requirements: htmlSchema({ required: false }),
  benefits: htmlSchema({ required: false }),
  preferredQualifications: htmlSchema({ required: false }),
  workSchedule: htmlSchema({ required: false }),
  expectedHours: z.coerce.number().min(0).nullish(),
};
export const jobDescriptionSchema = z.object(jobDescriptionSchemaPlain);

export type JobDescription = z.input<typeof jobDescriptionSchema>;

const jobCompensationSchemaPlain = {
  contractType: z.string().nullish(),
  minPay: z.coerce.number().min(0).nullish(),
  maxPay: z.coerce.number().min(0).nullish(),
  showPayBy: z.enum(JobShowPayByEnum, "Invalid show pay by option").nullish(),
  doNotDisclosePay: z.boolean().nullish(),
  paymentCycle: z
    .enum(JobPayCycleEnum, "Invalid payment cycle option")
    .nullish(),
};

export const jobCompensationSchema = z
  .object(jobCompensationSchemaPlain)
  .superRefine((val, ctx) => {
    const minPay = val.minPay ?? 0;
    const maxPay = val.maxPay ?? 0;

    if (minPay > maxPay) {
      ctx.addIssue({
        code: "custom",
        message: "Min pay should be less than max pay",
        path: ["minPay"],
      });
    }
  });

export type JobCompensation = z.input<typeof jobCompensationSchema>;

export const jobSchema = z
  .object(jobDetailsSchemaPlain)
  .extend(jobDescriptionSchemaPlain)
  .extend(jobCompensationSchemaPlain);

export type Job = z.input<typeof jobSchema>;

export const jobApiSchema = jobSchema.extend({
  jobId: idSchema({ name: "Job" }),
  postedOn: z.date().nullish(),
  staffManagerId: idSchema({ name: "Staff Manager", required: false }),
  description: z.string().nullish(),
  category: jobCategoryApiSchema.nullish(),
});

export const jobApiDataSchema = z.array(jobApiSchema);

export type ApiJob = z.infer<typeof jobApiSchema>;

export const jobDetailsDefaultValues: Partial<JobDetails> = {
  title: "",
};
