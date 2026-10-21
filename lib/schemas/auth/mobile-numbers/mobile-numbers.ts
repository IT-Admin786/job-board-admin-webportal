import z from "zod";

import { idSchema, mobileNumberSchema } from "@/lib/schemas/common";
import { MobileTypeEnum } from "@/lib/types";

export const mobileNumbersSchema = z.object({
  mobile: mobileNumberSchema({ name: "mobile" }),
  mobileType: z.enum(MobileTypeEnum).default(MobileTypeEnum.UNKNOWN),
  contactId: idSchema({ required: true }),
  verified: z.boolean().default(false),
});

export type Mobiles = z.input<typeof mobileNumberSchema>;

export const mobilesDefaultValues: Mobiles = {
  mobile: "",
  mobileType: MobileTypeEnum.UNKNOWN,
  contactId: "",
  verified: false,
};

export const mobilesApiSchema = mobileNumbersSchema
  .omit({
    verified: true,
  })
  .extend({
    mobileId: z.uuid(),
    verifiedAt: z.coerce.date().nullable(),
  });

export const mobilesApiDataSchema = z.array(mobilesApiSchema);

export type ApiMobiles = z.infer<typeof mobilesApiSchema>;
