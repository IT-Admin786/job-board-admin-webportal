import z from "zod";

import { htmlSchema, nameSchema, stringSchema } from "@/lib/schemas/common";

const jobBenefitTemplatePlainSchema = {
  name: nameSchema({ name: "Name", regex: /.*/ }),
  description: stringSchema({ name: "Description" })
    .min(1, "Description is required.")
    .max(255, "Description cannot exceed 255 characters."),
  content: htmlSchema({ name: "Content", required: true }),
};

export const jobBenefitTemplateSchema = z
  .object(jobBenefitTemplatePlainSchema)
  .extend({
    deactivated: z.boolean(),
  });

export type JobBenefitTemplateFormValues = z.infer<
  typeof jobBenefitTemplateSchema
>;

export const jobBenefitTemplateDefaultValue: JobBenefitTemplateFormValues = {
  name: "",
  description: "",
  content: "",
  deactivated: false,
};

export const jobBenefitTemplateApiSchema = z
  .object(jobBenefitTemplatePlainSchema)
  .extend({
    jobBenefitTemplateId: z.string(),
    deactivatedAt: z.coerce.date().nullable(),
    createdAt: z.coerce.date().optional(),
    updatedAt: z.coerce.date().nullable().optional(),
  });

export const jobBenefitTemplateApiDataSchema = z.array(
  jobBenefitTemplateApiSchema,
);

export type ApiJobBenefitTemplate = z.infer<typeof jobBenefitTemplateApiSchema>;
export type JobBenefitTemplateData = ApiJobBenefitTemplate[];
