import z from "zod";

import { idSchema, nameSchema } from "@/lib/schemas/common";

export const citySchema = z.object({
  name: nameSchema({ name: "City Name" }),
  code: z.string().trim().min(1, "City Code is required."),
  stateId: idSchema({ name: "State" }),
  deactivated: z.boolean().optional(),
});

export type CityFormValues = z.infer<typeof citySchema>;

export const cityDefaultValues: CityFormValues = {
  name: "",
  code: "",
  stateId: "",
  deactivated: true,
};

export const cityApiSchema = citySchema
  .extend({
    cityId: z.number(),
    stateId: z.number(),
    deactivatedAt: z.coerce.date().nullable(),
  })
  .omit({ deactivated: true });

export const cityApiDataSchema = z.array(cityApiSchema);

export type City = z.infer<typeof cityApiSchema>;
export type CityData = City[];

export type CityPutPayload = {
  cityId: number;
  city: Partial<CityFormValues>;
};
