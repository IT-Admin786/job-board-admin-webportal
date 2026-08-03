import z from "zod";

import { idSchema, nameSchema } from "@/lib/schemas/common";

export const citySchema = z.object({
  name: nameSchema({ customMessage: "City Name is required." }),
  code: z.string().trim().min(1, "City Code is required."),
  stateId: idSchema({ customMessage: "State is required." }),
});

export const cityDataSchema = z.array(
  citySchema.extend({
    stateId: z.coerce.string(),
    cityId: z.coerce.string(),
    deactivatedAt: z.string().nullable().optional(),
    createdAt: z.string().optional(),
    updatedAt: z.string().optional(),
  }),
);

export type CityFormValues = z.infer<typeof citySchema>;

export const cityDefaultValues: CityFormValues = {
  name: "",
  code: "",
  stateId: "",
};

export type City = z.infer<typeof cityDataSchema>[number];
export type CityData = z.infer<typeof cityDataSchema>;
