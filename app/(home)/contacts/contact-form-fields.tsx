import { HTMLInputTypeAttribute } from "react";
import { Control, Controller, FieldPath, FieldValues } from "react-hook-form";

import { DatePicker } from "@/components/common/date-picker";
import InputWithLabel from "@/components/common/input-with-label";
import { TextareaWithLabel } from "@/components/common/textarea-with-label";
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

interface FormTextFieldProps<T extends FieldValues> {
  control: Control<T>;
  name: FieldPath<T>;
  label: string;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
}

// Optional fields store an empty value as null; required fields keep the
// empty string so the schema reports them as required.
const toFieldValue = (value: string, required?: boolean) =>
  required ? value : value || null;

interface FormTextInputProps<
  T extends FieldValues,
> extends FormTextFieldProps<T> {
  type?: HTMLInputTypeAttribute;
}

export function FormTextInput<T extends FieldValues>({
  control,
  name,
  label,
  placeholder,
  type,
  required,
  disabled,
}: FormTextInputProps<T>) {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <InputWithLabel
          label={label}
          inputProps={{
            ...field,
            value: field.value ?? "",
            onChange: (event) =>
              field.onChange(toFieldValue(event.target.value, required)),
            type,
            placeholder,
            autoComplete: "off",
            disabled,
          }}
          error={fieldState.error?.message}
          required={required}
        />
      )}
    />
  );
}

interface FormTextareaProps<
  T extends FieldValues,
> extends FormTextFieldProps<T> {
  className?: string;
}

export function FormTextarea<T extends FieldValues>({
  control,
  name,
  label,
  placeholder,
  required,
  disabled,
  className,
}: FormTextareaProps<T>) {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <TextareaWithLabel
          className={className}
          label={label}
          textareaProps={{
            ...field,
            value: field.value ?? "",
            onChange: (event) =>
              field.onChange(toFieldValue(event.target.value, required)),
            placeholder,
            disabled,
          }}
          error={fieldState.error?.message}
          required={required}
        />
      )}
    />
  );
}
