import { VariantProps } from "class-variance-authority";

import { Field, FieldError } from "@/components/ui/field";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

import { FIELD_VARIANTS } from "@/lib/constants";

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
    <Field orientation={orientation} className={className}>
      <Label {...labelProps}>{label}</Label>
      <Textarea {...textareaProps} />
      {error && <FieldError>{error}</FieldError>}
    </Field>
  );
}
