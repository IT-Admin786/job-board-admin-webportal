import { HTMLInputTypeAttribute } from "react";
import { Control, Controller, FieldPath, FieldValues } from "react-hook-form";

import { DatePicker } from "@/components/common/date-picker";
import InputWithLabel from "@/components/common/input-with-label";
import { SwitchInput } from "@/components/common/switch-input";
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

interface FormDateInputProps<
  T extends FieldValues,
> extends FormTextFieldProps<T> {
  // Shows the field empty and disabled, e.g. an end date while still ongoing.
  notApplicable?: boolean;
  containerClassName?: string;
}

export function FormDateInput<T extends FieldValues>({
  control,
  name,
  label,
  placeholder,
  required,
  disabled,
  notApplicable,
  containerClassName,
}: FormDateInputProps<T>) {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => {
        const value: string | null = notApplicable ? null : field.value;

        return (
          <DatePicker
            fieldClassName={containerClassName}
            label={label}
            placeholder={placeholder}
            selected={value ? new Date(value) : undefined}
            defaultMonth={value ? new Date(value) : undefined}
            disabled={disabled || notApplicable}
            required={required}
            onSelect={(date) => {
              const formattedDate = date
                ? safeDateFormat(date, DateFormat.DATE_IN_Y_M_D, value)
                : null;

              field.onChange(toFieldValue(formattedDate ?? "", required));
            }}
            error={fieldState.error?.message}
          />
        );
      }}
    />
  );
}

interface FormOptionSelectProps<
  T extends FieldValues,
> extends FormTextFieldProps<T> {
  options: SelectOption[];
  containerClassName?: string;
}

export function FormOptionSelect<T extends FieldValues>({
  control,
  name,
  label,
  options,
  required,
  disabled,
  placeholder = "Select an option",
  containerClassName,
}: FormOptionSelectProps<T>) {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <Field className={containerClassName}>
          <FieldLabel required={required}>{label}</FieldLabel>
          <div className="w-full space-y-1">
            <Select
              value={field.value ?? ""}
              onValueChange={field.onChange}
              disabled={disabled}
            >
              <SelectTrigger
                className="w-full"
                aria-invalid={Boolean(fieldState.error)}
              >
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
            {fieldState.error && (
              <FieldError>{fieldState.error.message}</FieldError>
            )}
          </div>
        </Field>
      )}
    />
  );
}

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

interface FormSwitchProps<T extends FieldValues> {
  control: Control<T>;
  name: FieldPath<T>;
  label?: string;
  endLabel?: string;
  ariaLabel?: string;
  disabled?: boolean;
  className?: string;
}

export function FormSwitch<T extends FieldValues>({
  control,
  name,
  label,
  endLabel,
  ariaLabel,
  disabled,
  className,
}: FormSwitchProps<T>) {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <SwitchInput
          className={className}
          label={label}
          endLabel={endLabel}
          aria-label={ariaLabel}
          checked={Boolean(field.value)}
          onCheckedChange={field.onChange}
          error={fieldState.error?.message}
          disabled={disabled}
        />
      )}
    />
  );
}
