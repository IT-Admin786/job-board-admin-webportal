import z from "zod";

import {
  ALLOWED_NAME_REGEX,
  ISO_ALPHA_REGEX,
  STATE_CODE_REGEX,
  ZIP_CODE_REGEX,
} from "@/lib/constants";
import { descriptionSchema, idSchema, nameSchema } from "@/lib/schemas/common";

const ZIP_CODE_MAX_LENGTH = 10;

export const contactAddressSchema = z.object({
  contactId: idSchema({ required: true }),
  label: nameSchema({
    name: "Label",
    required: true,
    regex: ALLOWED_NAME_REGEX,
  }),
  addressLine1: descriptionSchema({ name: "Address line 1" }),
  addressLine2: descriptionSchema({ name: "Address line 2" }),
  city: nameSchema({ name: "City", required: true, regex: ALLOWED_NAME_REGEX }),
  state: nameSchema({
    name: "State",
    required: true,
    regex: ALLOWED_NAME_REGEX,
  }),
  stateCode: nameSchema({
    name: "State code",
    required: false,
    regex: STATE_CODE_REGEX,
  }),
  country: nameSchema({
    name: "Country",
    required: true,
    regex: ALLOWED_NAME_REGEX,
  }),
  countryCode: nameSchema({
    name: "Country code",
    required: false,
    regex: ISO_ALPHA_REGEX,
  }),
  zipCode: nameSchema({
    name: "Zip code",
    required: true,
    regex: ZIP_CODE_REGEX,
  }).max(
    ZIP_CODE_MAX_LENGTH,
    `Zip code cannot exceed ${ZIP_CODE_MAX_LENGTH} characters.`,
  ),
  latitude: z.number().nullish(),
  longitude: z.number().nullish(),
});

export type ContactAddress = z.input<typeof contactAddressSchema>;

export const contactAddressDefaultValues: ContactAddress = {
  contactId: "",
  label: "",
  addressLine1: null,
  addressLine2: null,
  city: "",
  state: "",
  stateCode: null,
  country: "",
  countryCode: null,
  zipCode: "",
  latitude: null,
  longitude: null,
};

export const locationApiSchema = z.object({
  type: z.literal("Point"),
  coordinates: z.tuple([z.number(), z.number()]),
});

export const contactAddressApiSchema = contactAddressSchema.extend({
  contactAddressId: idSchema({ name: "Contact address id", required: true }),
  location: locationApiSchema.nullish(),
});

export const contactAddressApiDataSchema = z.array(contactAddressApiSchema);

export type ApiContactAddress = z.infer<typeof contactAddressApiSchema>;
