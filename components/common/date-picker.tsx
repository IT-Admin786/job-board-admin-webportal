"use client";

import { CalendarDays } from "lucide-react";
import { Matcher } from "react-day-picker";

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
  minDate?: Date;
  maxDate?: Date;
  fieldClassName?: string;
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
  onSelect,
  minDate,
  maxDate,
  required,
  ...props
}: DatePickerProps) {
  let disabledMatchers: Matcher[] | boolean = [];

  if (isLoading || disabled) {
    disabledMatchers = false;
  } else {
    if (minDate) {
      disabledMatchers.push({
        before: minDate,
      });
    }

    if (maxDate) {
      disabledMatchers.push({
        after: maxDate,
      });
    }
  }
  return (
    <Field className={cn("mx-auto", fieldClassName)}>
      <FieldLabel required={required} htmlFor="date-picker-simple">
        {label}
      </FieldLabel>
      <Popover>
        <PopoverTrigger asChild>
          <div>
            <Button
              type="button"
              variant="outline"
              id="date-picker-simple"
              className="flex-col h-8 border-input gap-4 font-normal w-full"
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
            </Button>
            {error && <FieldError className="mt-1">{error}</FieldError>}
          </div>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0 space-y-2" align="start">
          <Calendar
            selected={selected}
            captionLayout="dropdown"
            onSelect={onSelect}
            disabled={disabledMatchers}
            required={required}
            {...props}
            defaultMonth={props.defaultMonth || selected}
            mode="single"
          />
        </PopoverContent>
      </Popover>
    </Field>
  );
}
