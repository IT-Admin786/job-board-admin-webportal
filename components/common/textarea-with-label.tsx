import { cva, VariantProps } from "class-variance-authority";

import { FieldError } from "@/components/ui/field";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

import { cn } from "@/lib/utils";

const textAreaVariants = cva("group/textarea-with-label flex gap-4", {
  variants: {
    variant: {
      row: "flex-row",
      col: "flex-col",
    },
  },
  defaultVariants: {
    variant: "col",
  },
});

interface TextareaWithLabelProps extends VariantProps<typeof textAreaVariants> {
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
  variant,
  className,
}: TextareaWithLabelProps) {
  return (
    <div className={cn(textAreaVariants({ variant, className }))}>
      <Label {...labelProps}>{label}</Label>
      <Textarea {...textareaProps} />
      {error && <FieldError>{error}</FieldError>}
    </div>
  );
}
