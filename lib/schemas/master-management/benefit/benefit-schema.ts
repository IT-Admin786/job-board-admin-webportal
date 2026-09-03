import z from "zod";

import { idSchema, nameSchema } from "@/lib/schemas/common";

export const benefitSchema = z.object({
  name: nameSchema({ name: "Benefit Name" }),
});

export const benefitDataSchema = z.array(
  benefitSchema.extend({
    benefitId: idSchema({ required: true, name: "benefitId" }),
    createdAt: z.string().optional(),
    updatedAt: z.string().optional(),
  }),
);

export const benefitDefaultValues: BenefitFormValues = {
  name: "",
};

export type BenefitFormValues = z.infer<typeof benefitSchema>;
export type BenefitsData = z.infer<typeof benefitDataSchema>;
