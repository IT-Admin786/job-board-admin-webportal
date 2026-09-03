import z from "zod";

import { nameSchema } from "@/lib/schemas/common";

export const certificationAreaTypeSchema = z.object({
  name: nameSchema({ name: "Certification Area Type Name" }),
});

export type CertificationAreaTypeFormValues = z.infer<
  typeof certificationAreaTypeSchema
>;

export const certificationAreaTypeDefaultValues: CertificationAreaTypeFormValues =
  {
    name: "",
  };

export const certificationAreaTypeApiSchema =
  certificationAreaTypeSchema.extend({
    certificationAreaTypeId: z.string(),
  });

export const certificationAreaTypeApiDataSchema = z.array(
  certificationAreaTypeApiSchema,
);

export type CertificationAreaType = z.infer<
  typeof certificationAreaTypeApiSchema
>;
export type CertificationAreaTypeData = CertificationAreaType[];
