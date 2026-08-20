import { VariantProps } from "class-variance-authority";

import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";

import { FIELD_VARIANTS } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface TextareaWithLabelProps extends VariantProps<typeof FIELD_VARIANTS> {
  textareaProps: React.ComponentProps<"textarea">;
  labelProps?: React.ComponentProps<"label">;
  label: string;
  error?: string;
  className?: string;
}

export function TextareaWithLabel({
  error,
  textareaProps,
  label,
  labelProps,
  orientation,
  className,
}: TextareaWithLabelProps) {
  return (
    <Field orientation={orientation} className={cn("col-span-8", className)}>
      <FieldLabel {...labelProps}>{label}</FieldLabel>
      <Textarea {...textareaProps} />
      {error && <FieldError>{error}</FieldError>}
    </Field>
  );
}
