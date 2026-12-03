"use client";

import { Controller, useFormContext, useWatch } from "react-hook-form";

import { SelectWithLabel } from "@/components/common";
import { DatePicker } from "@/components/common/date-picker";
import InputWithLabel from "@/components/common/input-with-label";
import { SwitchInput } from "@/components/common/switch-input";

import { DateFormat } from "@/lib/constants";
import { JOB_SCREENING_YES_NO_ANSWER_OPTIONS } from "@/lib/constants/jobs-and-applications";
import { JobProfileScreeningQuestionFormValues } from "@/lib/schemas/jobs-and-applications";
import { JobScreeningQuestionInputTypeEnum } from "@/lib/types/jobs-and-applications";
import { safeDateFormat, safeDateParse } from "@/lib/utils";
import { onlyPositiveInteger } from "@/lib/utils/validation/number-validation";

const toNumberOrNull = (value: string) => (value === "" ? null : Number(value));

interface JobProfileQuestionIdealAnswerFieldsProps {
  questionInputType: JobScreeningQuestionInputTypeEnum;
  disabled?: boolean;
}

export function JobProfileQuestionIdealAnswerFields({
  questionInputType,
  disabled,
}: JobProfileQuestionIdealAnswerFieldsProps) {
  const { control, setValue } =
    useFormContext<JobProfileScreeningQuestionFormValues>();
  const isRange = useWatch({ control, name: "isRange" });

  switch (questionInputType) {
    case JobScreeningQuestionInputTypeEnum.NUMERIC:
      return (
        <div className="flex flex-col gap-3">
          <Controller
            name="isRange"
            control={control}
            render={({ field }) => (
              <SwitchInput
                className="w-fit"
                endLabel="Switch to range"
                aria-label="Switch to range"
                checked={field.value}
                disabled={disabled}
                onCheckedChange={(isChecked) => {
                  field.onChange(isChecked);
                  if (isChecked) {
                    setValue("idealAnswers", []);
                    return;
                  }
                  setValue("minValue", null);
                  setValue("maxValue", null);
                }}
              />
            )}
          />

          {isRange ? (
            <div className="grid grid-cols-2 gap-4">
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
                        field.onChange(toNumberOrNull(e.target.value)),
                      type: "number",
                      placeholder: "e.g. 2",
                      autoComplete: "off",
                      disabled,
                      onKeyDown: onlyPositiveInteger,
                    }}
                    required
                    error={fieldState.error?.message}
                  />
                )}
              />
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
                        field.onChange(toNumberOrNull(e.target.value)),
                      type: "number",
                      placeholder: "e.g. 10",
                      autoComplete: "off",
                      disabled,
                      onKeyDown: onlyPositiveInteger,
                    }}
                    required
                    error={fieldState.error?.message}
                  />
                )}
              />
            </div>
          ) : (
            <Controller
              name="idealAnswers"
              control={control}
              render={({ field, fieldState }) => (
                <InputWithLabel
                  label="Ideal Answer"
                  inputProps={{
                    name: field.name,
                    ref: field.ref,
                    onBlur: field.onBlur,
                    value: field.value[0]?.idealAnswer ?? "",
                    onChange: (e) =>
                      field.onChange(
                        e.target.value ? [{ idealAnswer: e.target.value }] : [],
                      ),
                    type: "number",
                    placeholder: "e.g. 2",
                    autoComplete: "off",
                    disabled,
                    onKeyDown: onlyPositiveInteger,
                  }}
                  error={fieldState.error?.message}
                />
              )}
            />
          )}
        </div>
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
                disabled,
                items: JOB_SCREENING_YES_NO_ANSWER_OPTIONS,
                onValueChange: (option) =>
                  field.onChange(option ? [{ idealAnswer: option.value }] : []),
                value:
                  JOB_SCREENING_YES_NO_ANSWER_OPTIONS.find(
                    (option) => option.value === field.value[0]?.idealAnswer,
                  ) ?? null,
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
            const selectedDate =
              safeDateParse(
                field.value[0]?.idealAnswer,
                DateFormat.DATE_IN_Y_M_D,
              ) ?? undefined;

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
