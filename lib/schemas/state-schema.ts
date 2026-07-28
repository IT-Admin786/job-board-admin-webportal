import { z } from "zod";

import { countryIdSchema, stateCodeSchema, stateNameSchema } from "./common";

export const defaultValues = {
  stateName: "",
  stateCode: "",
  countryId: "",
};

export const getStateValidationSchema = () =>
  z.object({
    stateName: stateNameSchema(),
    stateCode: stateCodeSchema(),
    countryId: countryIdSchema(),
  });

export type StateFormValues = z.infer<
  ReturnType<typeof getStateValidationSchema>
>;
