import { z } from "zod";

import type { SchemaOptions } from "@/lib/schemas/common";
import { STATE_CODE_MAX_LENGTH, STATE_CODE_REGEX } from "@/lib/constants";
import { idSchema, nameSchema } from "@/lib/schemas/common";

const stateCodeSchema = (options?: SchemaOptions) => {
  const isRequired = options?.required ?? true;

  const base = z
    .string()
    .trim()
    .toUpperCase()
    .min(1, options?.customMessage || "State Code is required.")
    .max(
      STATE_CODE_MAX_LENGTH,
      `State Code cannot exceed ${STATE_CODE_MAX_LENGTH} characters.`,
    )
    .regex(
      STATE_CODE_REGEX,
      "State Code can only contain letters, numbers, hyphens, and underscores.",
    );

  if (!isRequired) {
    return base.optional();
  }

  return base;
};

export const stateSchema = z.object({
  name: nameSchema({ customMessage: "State Name is required." }),
  code: stateCodeSchema(),
  countryId: idSchema({ customMessage: "Country ID is required." }),
});

export type StateFormValues = z.infer<typeof stateSchema>;

export const stateDefaultValues: StateFormValues = {
  name: "",
  code: "",
  countryId: "",
};

export const statesDataSchema = z.array(
  z.object({
    stateId: z.number(),
    name: z.string(),
    code: z.string(),
    countryId: z.number(),
  }),
);

export type State = z.infer<typeof statesDataSchema>[number];
export type StatesData = z.infer<typeof statesDataSchema>;
