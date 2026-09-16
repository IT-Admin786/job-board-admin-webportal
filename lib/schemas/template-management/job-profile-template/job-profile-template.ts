import z from "zod";

import { htmlSchema, idSchema, nameSchema } from "@/lib/schemas/common";
import { jobProfileApiSchema } from "@/lib/schemas/jobs-and-applications/job-profile";
import { JobProfileTemplateTypeEnum } from "@/lib/types/template-management/job-profile-template";

const jobProfileTemplatePlainSchema = {
  jobProfileId: idSchema({ name: "Job Profile" }),
  name: nameSchema({ name: "Name", regex: /.*/ }),
  type: z.enum(JobProfileTemplateTypeEnum, "Please select a valid type"),
  content: htmlSchema({ name: "Content" }),
};

export const jobProfileTemplateSchema = z
  .object(jobProfileTemplatePlainSchema)
  .extend({
    deactivated: z.boolean(),
  });

export type JobProfileTemplateFormValues = z.infer<
  typeof jobProfileTemplateSchema
>;

export const jobProfileTemplateDefaultValue: Partial<JobProfileTemplateFormValues> =
  {
    jobProfileId: "",
    type: JobProfileTemplateTypeEnum.DESCRIPTION,
    content: "",
    deactivated: false,
    name: "",
  };

const jobProfileRelationApiSchema = jobProfileApiSchema.omit({
  updatedAt: true,
  createdAt: true,
});

export const jobProfileTemplateApiSchema = z
  .object(jobProfileTemplatePlainSchema)
  .extend({
    jobProfileTemplateId: idSchema({ name: "Job Profile Template" }),
    jobProfileId: idSchema({ name: "Job Profile" }),
    deactivatedAt: z.coerce.date().nullable(),
    profile: jobProfileRelationApiSchema,
  });

export const jobProfileTemplateApiDataSchema = z.array(
  jobProfileTemplateApiSchema,
);

export type ApiJobProfileTemplate = z.infer<typeof jobProfileTemplateApiSchema>;
export type JobProfileTemplateData = ApiJobProfileTemplate[];
