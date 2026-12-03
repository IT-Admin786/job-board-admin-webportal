import z from "zod";

import { idSchema, nameSchema } from "@/lib/schemas/common";

const screeningQuestionCategoryBaseSchema = z.object({
  name: nameSchema({ name: "Name", regex: /.*/ }),
});

export const screeningQuestionCategorySchema =
  screeningQuestionCategoryBaseSchema.extend({
    deactivated: z.boolean(),
  });

export type ScreeningQuestionCategoryFormValues = z.infer<
  typeof screeningQuestionCategorySchema
>;

export const screeningQuestionCategoryDefaultValue: ScreeningQuestionCategoryFormValues =
  {
    name: "",
    deactivated: false,
  };

export const screeningQuestionCategoryApiSchema =
  screeningQuestionCategoryBaseSchema.extend({
    screeningQuestionCategoryId: idSchema(),
    deactivatedAt: z.coerce.date().nullable(),
    createdAt: z.coerce.date().optional(),
    updatedAt: z.coerce.date().nullable().optional(),
  });

export const screeningQuestionCategoryApiDataSchema = z.array(
  screeningQuestionCategoryApiSchema,
);

export type ApiScreeningQuestionCategory = z.infer<
  typeof screeningQuestionCategoryApiSchema
>;
export type ScreeningQuestionCategoryData = ApiScreeningQuestionCategory[];
