import { z } from "zod";

import { InputType } from "@/lib/constants";

export const configFieldsSchema = z
  .object({
    configKey: z.string().min(1, "Config key is required"),
    configValue: z.string(),
    inputType: z.enum(InputType, { message: "Input type is required" }),
    isSystemDefined: z.boolean(),
  })
  .superRefine((data, ctx) => {
    const value = data.configValue.trim();

    if (data.inputType === InputType.BOOLEAN) {
      if (value !== "true" && value !== "false") {
        ctx.addIssue({
          code: "custom",
          message: "Config value must be True or False",
          path: ["configValue"],
        });
      }
      return;
    }

    if (data.inputType === InputType.NUMBER) {
      if (!value) {
        ctx.addIssue({
          code: "custom",
          message: "Config value is required",
          path: ["configValue"],
        });
        return;
      }

      const numericValue = Number(value);

      if (Number.isNaN(numericValue)) {
        ctx.addIssue({
          code: "custom",
          message: "Config value must be a valid number",
          path: ["configValue"],
        });
        return;
      }

      if (numericValue < 0) {
        ctx.addIssue({
          code: "custom",
          message: "Config value cannot be negative",
          path: ["configValue"],
        });
      }
      return;
    }

    if (!value) {
      ctx.addIssue({
        code: "custom",
        message: "Config value is required",
        path: ["configValue"],
      });
    }
  });

export type SystemConfigInput = z.infer<typeof configFieldsSchema>;

export const configDefaultValues: SystemConfigInput = {
  configKey: "",
  configValue: "",
  inputType: InputType.TEXT,
  isSystemDefined: true,
};

export const configItemSchema = z.object({
  configKey: z.string(),
  configValue: z.string(),
  inputType: z.enum(InputType),
  isSystemDefined: z.boolean(),
  systemConfigId: z.string(),
  deactivatedAt: z.string().nullable(),
  createdAt: z.string().optional(),
  updatedAt: z.string().optional(),
});

export const configDataSchema = z.array(configItemSchema);
export const configDataArraySchema = z.array(configDataSchema);

export type Config = z.infer<typeof configItemSchema>;
export type ConfigData = z.infer<typeof configDataSchema>;
