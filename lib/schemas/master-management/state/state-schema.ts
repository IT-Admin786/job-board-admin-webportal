import { z } from "zod";

import { STATE_CODE_MAX_LENGTH, STATE_CODE_REGEX } from "@/lib/constants";
import { idSchema, nameSchema } from "@/lib/schemas/common";

const stateCodeSchema = () => {
  const base = z
    .string()
    .trim()
    .toUpperCase()
    .min(1, "State Code is required.")
    .max(
      STATE_CODE_MAX_LENGTH,
      `State Code cannot exceed ${STATE_CODE_MAX_LENGTH} characters.`,
    )
    .regex(
      STATE_CODE_REGEX,
      "State Code can only contain letters, numbers, hyphens, and underscores.",
    );

  return base;
};

export const stateSchema = z.object({
  name: nameSchema({ name: "State Name" }),
  code: stateCodeSchema(),
  countryId: idSchema({ name: "Country" }),
  deactivated: z.boolean().optional(),
});

export type StateFormValues = z.infer<typeof stateSchema>;

export const stateDefaultValues: StateFormValues = {
  name: "",
  code: "",
  countryId: "",
  deactivated: true,
};

export const statesDataSchema = z.array(
  z.object({
    stateId: z.number(),
    name: z.string(),
    code: z.string(),
    countryId: z.number(),
    deactivatedAt: z.coerce.date().nullable(),
  }),
);

export type State = z.infer<typeof statesDataSchema>[number];
export type StatesData = z.infer<typeof statesDataSchema>;

export type StatePutPayload = {
  stateId: number;
  state: Partial<StateFormValues>;
};
