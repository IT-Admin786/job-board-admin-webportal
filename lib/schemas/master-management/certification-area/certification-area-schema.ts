import z from "zod";

import { nameSchema } from "@/lib/schemas/common";

export const certificationAreaSchema = z.object({
  name: nameSchema({ name: "name" }),
});

export type CertificationAreaFormValues = z.infer<
  typeof certificationAreaSchema
>;

export const certificationAreaDefaultValue: CertificationAreaFormValues = {
  name: "",
};

export const certificationAreaApiSchema = certificationAreaSchema.extend({
  certificationAreaId: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
});

export const certificationAreaApiDataSchema = z.array(
  certificationAreaApiSchema,
);

export type ApiCertificationArea = z.infer<typeof certificationAreaApiSchema>;
export type CertificationAreaData = ApiCertificationArea[];
