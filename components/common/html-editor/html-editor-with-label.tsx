import { VariantProps } from "class-variance-authority";

import { HtmlEditor } from "@/components/common/html-editor";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";

import { FIELD_VARIANTS } from "@/lib/constants";
import type { HtmlEditorProps } from "@/lib/types/common-components";
import { cn } from "@/lib/utils";

interface HtmlEditorWithLabelProps extends VariantProps<typeof FIELD_VARIANTS> {
  editorProps: HtmlEditorProps;
  labelProps?: React.ComponentProps<"label">;
  label: string;
  error?: string;
  className?: string;
  required?: boolean;
}

export function HtmlEditorWithLabel({
  error,
  editorProps,
  label,
  labelProps,
  orientation,
  className,
  required = false,
}: HtmlEditorWithLabelProps) {
  return (
    <Field orientation={orientation} className={cn("col-span-8", className)}>
      <FieldLabel {...labelProps} required={required}>
        {label}
      </FieldLabel>
      <HtmlEditor {...editorProps} />
      {error && <FieldError>{error}</FieldError>}
    </Field>
  );
}
