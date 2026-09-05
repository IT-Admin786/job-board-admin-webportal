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
  return (
    <Field orientation={orientation} className={containerClassName}>
      <FieldLabel
        {...labelProps}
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
        />
      </div>
    </Field>
  );
};

export default InputWithLabel;
