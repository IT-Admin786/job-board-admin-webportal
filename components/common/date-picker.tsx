"use client";

import { CalendarDays } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

import { DateFormat } from "@/lib/constants";
import { CalendarProps } from "@/lib/types";
import { cn, safeDateFormat } from "@/lib/utils";

type DatePickerProps = Omit<CalendarProps, "mode"> & {
  label?: string;
  error?: string;
  isLoading?: boolean;
  placeholder?: string;
  fieldClassName?: string;
  mode?: "single";
  onSelect?: (date: Date | undefined) => void;
};

export function DatePicker({
  label,
  error,
  fieldClassName,
  isLoading,
  selected,
  placeholder = "Pick a Date",
  disabled,
  mode = "single",
  onSelect,
  ...props
}: DatePickerProps) {
  return (
    <Field className={cn("mx-auto", fieldClassName)}>
      <FieldLabel htmlFor="date-picker-simple">{label}</FieldLabel>
      <Popover>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            id="date-picker-simple"
            className="flex-col gap-4 font-normal"
            loading={isLoading}
          >
            <div className="flex items-center justify-between w-full">
              {selected ? (
                safeDateFormat(selected, DateFormat.DATE)
              ) : (
                <span>{placeholder}</span>
              )}
              <CalendarDays />
            </div>
            {error && <FieldError>{error}</FieldError>}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0 space-y-2" align="start">
          <Calendar
            selected={selected}
            mode={mode}
            captionLayout="dropdown"
            onSelect={onSelect}
            disabled={isLoading || disabled}
            {...props}
            required={true}
          />
        </PopoverContent>
      </Popover>
    </Field>
  );
}
