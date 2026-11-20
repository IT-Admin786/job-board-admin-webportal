"use client";

import { useState } from "react";
import { Controller, useFormContext } from "react-hook-form";

import { SelectWithLabel } from "@/components/common";
import { DatePicker } from "@/components/common/date-picker";
import InputWithLabel from "@/components/common/input-with-label";
import { SwitchInput } from "@/components/common/switch-input";

import { DateFormat } from "@/lib/constants";
import { JOB_SCREENING_YES_NO_ANSWER_OPTIONS } from "@/lib/constants/jobs-and-applications";
import { JobScreeningQuestion } from "@/lib/schemas/jobs-and-applications";
import { JobScreeningQuestionInputTypeEnum } from "@/lib/types/jobs-and-applications";
import { cn, safeDateFormat } from "@/lib/utils";
import { onlyPositiveInteger } from "@/lib/utils/validation/number-validation";

interface JobScreeningIdealAnswerInputProps {
  questionInputType: JobScreeningQuestionInputTypeEnum;
}

export function JobScreeningIdealAnswerInput({
  questionInputType,
}: JobScreeningIdealAnswerInputProps) {
  const { control, getValues, setValue } =
    useFormContext<JobScreeningQuestion>();
  const [isRange, setIsRange] = useState(
    () => typeof getValues("maxValue") === "number",
  );

  switch (questionInputType) {
    case JobScreeningQuestionInputTypeEnum.NUMERIC:
      return (
        <>
          <SwitchInput
            orientation="horizontal"
            label="Is Range"
            checked={isRange}
            onCheckedChange={(isChecked) => {
              setIsRange(isChecked);
              if (!isChecked) {
                setValue("maxValue", null);
              }
            }}
          />

          <div className={cn("grid gap-4", isRange && "grid-cols-2")}>
            <Controller
              name="minValue"
              control={control}
              render={({ field, fieldState }) => (
                <InputWithLabel
                  label="Minimum Value"
                  containerClassName="col-span-1 md:col-span-1 lg:col-span-1"
                  inputProps={{
                    ...field,
                    value: field.value ?? "",
                    onChange: (e) =>
                      field.onChange(
                        e.target.value === "" ? null : Number(e.target.value),
                      ),
                    type: "number",
                    placeholder: "e.g. 2",
                    autoComplete: "off",
                    onKeyDown: onlyPositiveInteger,
                  }}
                  required={isRange}
                  error={fieldState.error?.message}
                />
              )}
            />

            {isRange && (
              <Controller
                name="maxValue"
                control={control}
                render={({ field, fieldState }) => (
                  <InputWithLabel
                    label="Maximum Value"
                    containerClassName="col-span-1 md:col-span-1 lg:col-span-1"
                    inputProps={{
                      ...field,
                      value: field.value ?? "",
                      onChange: (e) =>
                        field.onChange(
                          e.target.value === "" ? null : Number(e.target.value),
                        ),
                      type: "number",
                      placeholder: "e.g. 10",
                      autoComplete: "off",
                      onKeyDown: onlyPositiveInteger,
                    }}
                    required
                    error={fieldState.error?.message}
                  />
                )}
              />
            )}
          </div>
        </>
      );
    case JobScreeningQuestionInputTypeEnum.BOOLEAN:
      return (
        <Controller
          name="idealAnswers"
          control={control}
          render={({ field, fieldState }) => (
            <SelectWithLabel
              label="Ideal Answer"
              placeholder="Select ideal answer"
              emptyText="No Answers Found"
              comboboxProps={{
                autoComplete: "off",
                items: JOB_SCREENING_YES_NO_ANSWER_OPTIONS,
                onValueChange: (option) => {
                  field.onChange(option ? [{ idealAnswer: option.value }] : []);
                },
                value:
                  JOB_SCREENING_YES_NO_ANSWER_OPTIONS.find(
                    (option) => option.value === field.value?.[0]?.idealAnswer,
                  ) || null,
              }}
              comboInputProps={{ showClear: false }}
              error={fieldState.error?.message}
              required
            />
          )}
        />
      );
    case JobScreeningQuestionInputTypeEnum.DATE:
      return (
        <Controller
          name="idealAnswers"
          control={control}
          render={({ field, fieldState }) => {
            const idealAnswer = field.value?.[0]?.idealAnswer;
            const selectedDate = idealAnswer
              ? new Date(idealAnswer)
              : undefined;
            return (
              <DatePicker
                fieldClassName="mx-0"
                label="Latest Ideal Date"
                placeholder="Applicants match on or before this date"
                selected={selectedDate}
                defaultMonth={selectedDate}
                onSelect={(date) => {
                  const value = safeDateFormat(
                    date,
                    DateFormat.DATE_IN_Y_M_D,
                    null,
                  );
                  field.onChange(value ? [{ idealAnswer: value }] : []);
                }}
                required
                error={fieldState.error?.message}
              />
            );
          }}
        />
      );
    default:
      return null;
  }
}
