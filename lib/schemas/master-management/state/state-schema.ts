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

export const stateDefaultValues = {
  stateName: "",
  stateCode: "",
  countryId: "",
};

export const getStateValidationSchema = () =>
  z.object({
    stateName: nameSchema({ customMessage: "State Name is required." }),
    stateCode: stateCodeSchema(),
    countryId: idSchema(),
  });

export type StateFormValues = z.infer<
  ReturnType<typeof getStateValidationSchema>
>;
