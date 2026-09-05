import { VariantProps } from "class-variance-authority";

import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";

import { FIELD_VARIANTS } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface TextareaWithLabelProps extends VariantProps<typeof FIELD_VARIANTS> {
  textareaProps: Omit<React.ComponentProps<"textarea">, "value"> & {
    value?: string | null;
  };
  labelProps?: React.ComponentProps<"label">;
  label: string;
  error?: string;
  className?: string;
  required?: boolean;
}

export function TextareaWithLabel({
  error,
  textareaProps: { value: textAreaValue, ...textareaProps },
  label,
  labelProps,
  orientation,
  className,
  required = false,
}: TextareaWithLabelProps) {
  return (
    <Field orientation={orientation} className={cn("col-span-8", className)}>
      <FieldLabel {...labelProps} required={required}>
        {label}
      </FieldLabel>
      <Textarea
        value={textAreaValue === null ? "" : textAreaValue}
        {...textareaProps}
      />
      {error && <FieldError>{error}</FieldError>}
    </Field>
  );
}
