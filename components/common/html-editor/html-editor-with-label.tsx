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
  actions?: React.ReactNode;
}

export function HtmlEditorWithLabel({
  error,
  editorProps,
  label,
  labelProps,
  orientation,
  className,
  required = false,
  actions,
}: HtmlEditorWithLabelProps) {
  return (
    <Field orientation={orientation} className={cn("col-span-8", className)}>
      <div className="flex items-center justify-between gap-2 w-full">
        <FieldLabel {...labelProps} required={required}>
          {label}
        </FieldLabel>
        {actions}
      </div>

      <HtmlEditor {...editorProps} />
      {error && <FieldError>{error}</FieldError>}
    </Field>
  );
}
