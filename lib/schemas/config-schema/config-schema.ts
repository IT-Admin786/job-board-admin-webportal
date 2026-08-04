import { z } from "zod";

export const configDefaultValues: SystemConfigInput = {
  configKey: "",
  configValue: "",
  inputType: "",
  isSystemDefined: true,
};

export const InputOptions = [
  { id: "text", value: "text", label: "Text" },
  { id: "number", value: "number", label: "Number" },
  { id: "boolean", value: "boolean", label: "Boolean" },
];

export const createSystemConfigSchema = z.object({
  configKey: z.string().min(1, "Config key is required"),
  configValue: z.string().min(1, "Config value is required"),
  inputType: z.string().min(1, "Input type is required"),
  isSystemDefined: z.boolean(),
});

export type SystemConfigInput = z.infer<typeof createSystemConfigSchema>;

export const ConfigDataSchema = z.array(
  createSystemConfigSchema.extend({
    systemConfigId: z.string(),
    deactivatedAt: z.string().nullable(),
    createdAt: z.string().optional(),
    updatedAt: z.string().optional(),
  }),
);

export const ConfigData = z.array(ConfigDataSchema);
export type Config = z.infer<typeof ConfigDataSchema>;
export type ConfigData = z.infer<typeof ConfigData>;
