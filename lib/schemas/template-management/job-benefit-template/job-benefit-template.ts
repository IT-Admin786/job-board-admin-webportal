import z from "zod";

import { htmlSchema, nameSchema } from "@/lib/schemas/common";

const jobBenefitTemplatePlainSchema = {
  name: nameSchema({ name: "Name", regex: /.*/ }),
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
