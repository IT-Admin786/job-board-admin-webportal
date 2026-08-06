import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { InputFieldProps } from "@/lib/types/common";
import { cn } from "@/lib/utils";

const InputWithLabel = ({
  label,
  labelProps,
  inputProps,
  containerClassName,
  required = false,
  orientation,
  error,
}: InputFieldProps) => {
  return (
    <Field orientation={orientation} className={containerClassName}>
      <Label
        {...labelProps}
        required={required}
        className={cn("whitespace-nowrap", labelProps?.className)}
      >
        {label}
      </Label>
      <Input
        className={cn(
          "border-input bg-transparent p-4 focus-visible:ring-2 focus-visible:ring-ring focus-visible:border-primary w-full",
        )}
        error={error}
        {...inputProps}
      />
    </Field>
  );
};

export default InputWithLabel;
