import z from "zod";

import { SLUG_REGEX } from "@/lib/constants";
import { contactApiSchema } from "@/lib/schemas/auth/contact";
import { staffApiSchema } from "@/lib/schemas/auth/staff";
import {
  dateSchema,
  htmlSchema,
  idSchema,
  nameSchema,
} from "@/lib/schemas/common";
import {
  addressApiSchema,
  schoolApiSchema,
} from "@/lib/schemas/district-and-school";
import { jobProfileApiSchema } from "@/lib/schemas/jobs-and-applications/job-profile";
import { jobScreeningQuestionApiDataSchema } from "@/lib/schemas/jobs-and-applications/job-screening-question";
import { jobCategoryApiSchema } from "@/lib/schemas/master-management";
import {
  JobPayCycleEnum,
  JobShowPayByEnum,
  JobStatusEnum,
} from "@/lib/types/jobs-and-applications";
import { getIsJobPostedOnRequired } from "@/lib/utils/jobs-and-applications";

const jobDetailsSchemaPlain = {
  managerId: idSchema({ name: "Manager", required: false }),
  staffManagerId: idSchema({ name: "Staff Manager", required: false }),
  schoolId: idSchema({ name: "School" }),
  jobCategoryId: idSchema({ name: "Job Category" }),
  jobProfileId: idSchema({ name: "Job Profile" }),
  noOfPositions: z.number().nullish(),
  status: z.enum(JobStatusEnum).nullish(),
  postedOn: dateSchema({ name: "Posted Date", required: false }),
  expiresAt: dateSchema({ name: "Expiration" }),
  title: nameSchema({ name: "Job", regex: /.*/ }),
  slug: nameSchema({ name: "Slug", regex: SLUG_REGEX }),
  locationType: z.string().nullish(),
  addressId: idSchema({ name: "Address" }),
};

const getJobDetailsSchema = (isEdit: boolean = false) =>
  z
    .object(jobDetailsSchemaPlain)
    .extend({
      staffManagerId: idSchema({
        name: "Staff Manager",
        required: false,
      }).refine(
        (val) => {
          return isEdit ? true : Boolean(val);
        },
        { message: "Staff Manager is required" },
      ),
    })
    .superRefine((val, ctx) => {
      if (getIsJobPostedOnRequired(val.status) || val.postedOn) {
        if (!val.postedOn) {
          ctx.addIssue({
            code: "custom",
            message: "Posted Date is required, when job status is not pending",
            path: ["postedOn"],
          });
        } else if (val.expiresAt && val.expiresAt < val.postedOn) {
          ctx.addIssue({
            code: "custom",
            message: "Expiration Date should be greater than Posted Date",
            path: ["expiresAt"],
          });
        }
      }
    });

export const jobDetailsSchema = getJobDetailsSchema();
export const jobDetailsUpdateSchema = getJobDetailsSchema(true);

export type JobDetails = z.input<typeof jobDetailsSchema>;
export type JobDetailsOutput = z.output<typeof jobDetailsSchema>;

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
export type JobCompensationOutput = z.output<typeof jobCompensationSchema>;

export const jobSchema = z
  .object(jobDetailsSchemaPlain)
  .extend(jobDescriptionSchemaPlain)
  .extend(jobCompensationSchemaPlain);

export type Job = z.input<typeof jobSchema>;

export const jobApiSchema = jobSchema.extend({
  jobId: idSchema({ name: "Job" }),
  staffManagerId: idSchema({ name: "Staff Manager", required: false }),
  description: z.string().nullish(),
  category: jobCategoryApiSchema.nullish(),
  profile: jobProfileApiSchema.nullish(),
  school: schoolApiSchema.nullish(),
  address: addressApiSchema.nullish(),
  manager: contactApiSchema.nullish(),
  staffManager: staffApiSchema.nullish(),
  screeningQuestions: jobScreeningQuestionApiDataSchema.nullish(),
});

export const jobApiDataSchema = z.array(jobApiSchema);

export type ApiJob = z.infer<typeof jobApiSchema>;

export const jobDetailsDefaultValues: Partial<JobDetails> = {
  title: "",
  slug: "",
  status: JobStatusEnum.PENDING,
};
