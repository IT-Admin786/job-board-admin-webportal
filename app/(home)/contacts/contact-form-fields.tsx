import { DatePicker } from "@/components/common/date-picker";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { DateFormat } from "@/lib/constants";
import { SelectOption } from "@/lib/types";
import { safeDateFormat } from "@/lib/utils";

interface FormDateInputProps {
  label: string;
  value?: string | null;
  onChange: (value: string | null) => void;
  error?: string;
  disabled?: boolean;
  containerClassName?: string;
}

interface FormOptionSelectProps {
  label: string;
  value?: string | null;
  options: SelectOption[];
  onChange: (value: string) => void;
  error?: string;
  required?: boolean;
  disabled?: boolean;
  placeholder?: string;
  containerClassName?: string;
}

export function FormDateInput({
  label,
  value,
  onChange,
  error,
  disabled,
  containerClassName,
}: FormDateInputProps) {
  return (
    <DatePicker
      fieldClassName={containerClassName}
      label={label}
      selected={value ? new Date(value) : undefined}
      defaultMonth={value ? new Date(value) : undefined}
      disabled={disabled}
      onSelect={(date) =>
        onChange(
          date ? safeDateFormat(date, DateFormat.DATE_IN_Y_M_D, value) : null,
        )
      }
      error={error}
    />
  );
}

export function FormOptionSelect({
  label,
  value,
  options,
  onChange,
  error,
  required,
  disabled,
  placeholder = "Select an option",
  containerClassName,
}: FormOptionSelectProps) {
  return (
    <Field className={containerClassName}>
      <FieldLabel required={required}>{label}</FieldLabel>
      <div className="w-full space-y-1">
        <Select
          value={value ?? ""}
          onValueChange={onChange}
          disabled={disabled}
        >
          <SelectTrigger className="w-full" aria-invalid={Boolean(error)}>
            <SelectValue placeholder={placeholder} />
          </SelectTrigger>
          <SelectContent>
            {options.map((option) => (
              <SelectItem key={option.value} value={String(option.value)}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {error && <FieldError>{error}</FieldError>}
      </div>
    </Field>
  );
}
