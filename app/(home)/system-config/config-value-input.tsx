"use client";

import { ControllerRenderProps } from "react-hook-form";

import { SelectWithLabel } from "@/components/common";
import InputWithLabel from "@/components/common/input-with-label";

import { InputType, TRUE_FALSE_OPTIONS } from "@/lib/constants";
import { SystemConfigInput } from "@/lib/schemas/config-schema/config-schema";

interface ConfigValueInputProps {
  inputType?: InputType;
  field: ControllerRenderProps<SystemConfigInput, "configValue">;
  error?: string;
  disabled?: boolean;
}

export const ConfigValueInput = ({
  inputType,
  field,
  error,
  disabled = false,
}: ConfigValueInputProps) => {
  if (inputType === InputType.BOOLEAN) {
    return (
      <SelectWithLabel
        orientation="horizontal"
        label="Config Value"
        required
        error={error}
        placeholder="Select config value"
        comboboxProps={{
          value:
            TRUE_FALSE_OPTIONS.find((option) => option.value === field.value) ??
            null,
          items: TRUE_FALSE_OPTIONS,
          onValueChange: (option) => {
            field.onChange(option ? String(option.value) : "");
          },
        }}
      />
    );
  }

  const isNumber = inputType === InputType.NUMBER;

  return (
    <InputWithLabel
      label="Config Value"
      required
      orientation="horizontal"
      error={error}
      inputProps={{
        ...field,
        type: isNumber ? "number" : "text",
        placeholder: isNumber ? "Enter number value" : "Enter config value",
        autoComplete: "off",
        disabled,
      }}
    />
  );
};
