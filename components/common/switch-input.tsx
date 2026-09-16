import { VariantProps } from "class-variance-authority";

import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Switch } from "@/components/ui/switch";

import { FIELD_VARIANTS } from "@/lib/constants";
import { SwitchProps } from "@/lib/types";

type SwitchInputProps = {
  label?: string;
  className?: string;
  switchClassName?: string;
  startLabel?: string;
  endLabel?: string;
  error?: string;
} & VariantProps<typeof FIELD_VARIANTS> &
  Omit<SwitchProps, "className">;

export function SwitchInput({
  label,
  orientation,
  className,
  switchClassName,
  startLabel,
  endLabel,
  error,
  ...props
}: SwitchInputProps) {
  return (
    <Field orientation={orientation} className={className}>
      {label && <FieldLabel>{label}</FieldLabel>}
      <div className="flex items-center gap-2 text-sm">
        {startLabel && (
          <span className="text-muted-foreground">{startLabel}</span>
        )}
        <Switch className={switchClassName} {...props} />
        {endLabel && <span className="text-muted-foreground">{endLabel}</span>}
      </div>
      {error && <FieldError>{error}</FieldError>}
    </Field>
  );
}
