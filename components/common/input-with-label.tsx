"use client";

import { useId } from "react";

import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

import { InputFieldProps } from "@/lib/types/common";
import { cn } from "@/lib/utils";

const InputWithLabel = ({
  label,
  labelProps,
  inputProps: { value: inputValue, ...inputProps },
  containerClassName,
  required = false,
  orientation,
  error,
}: InputFieldProps) => {
  const generatedId = useId();
  const inputId = inputProps.id ?? labelProps?.htmlFor ?? generatedId;

  return (
    <Field orientation={orientation} className={containerClassName}>
      <FieldLabel
        {...labelProps}
        htmlFor={inputId}
        required={required}
        className={cn("whitespace-nowrap", labelProps?.className)}
      >
        {label}
      </FieldLabel>
      <div>
        <Input
          className="border-input bg-transparent p-4 focus-visible:ring-2 focus-visible:ring-ring focus-visible:border-primary w-full"
          error={error}
          errorClassName="mt-1"
          value={inputValue === null ? "" : inputValue}
          aria-invalid={Boolean(error)}
          {...inputProps}
          id={inputId}
        />
      </div>
    </Field>
  );
};

export default InputWithLabel;
