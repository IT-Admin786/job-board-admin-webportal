"use client";

import { Controller, useFormContext } from "react-hook-form";

import { SelectWithLabel } from "@/components/common";

import {
  JOB_SCREENING_MIN_OPTIONS,
  JOB_SCREENING_OPTION_RESPONSE_TYPES,
  JOB_SCREENING_QUESTION_INPUT_TYPE_OPTIONS,
} from "@/lib/constants/jobs-and-applications";
import { JobScreeningQuestion } from "@/lib/schemas/jobs-and-applications";
import {
  JobScreeningQuestionInputTypeEnum,
  JobScreeningYesNoAnswerEnum,
} from "@/lib/types/jobs-and-applications";

export function JobScreeningResponseTypeSelect() {
  const { control, setValue } = useFormContext<JobScreeningQuestion>();

  return (
    <Controller
      name="questionInputType"
      control={control}
      render={({ field, fieldState }) => (
        <SelectWithLabel
          label="Response Type"
          placeholder="Select response type"
          emptyText="No Response Types Found"
          comboboxProps={{
            autoComplete: "off",
            items: JOB_SCREENING_QUESTION_INPUT_TYPE_OPTIONS,
            onValueChange: (option) => {
              if (!option) return;
              const wasOptionType =
                JOB_SCREENING_OPTION_RESPONSE_TYPES.includes(field.value);
              const isOptionType = JOB_SCREENING_OPTION_RESPONSE_TYPES.includes(
                option.value,
              );
              field.onChange(option.value);
              setValue("minValue", null);
              setValue("maxValue", null);
              if (!(wasOptionType && isOptionType)) {
                setValue(
                  "idealAnswers",
                  option.value === JobScreeningQuestionInputTypeEnum.BOOLEAN
                    ? [{ idealAnswer: JobScreeningYesNoAnswerEnum.YES }]
                    : [],
                );
              }
              if (!isOptionType) {
                setValue("options", []);
              } else if (!wasOptionType) {
                setValue(
                  "options",
                  Array.from({ length: JOB_SCREENING_MIN_OPTIONS }, () => ({
                    value: "",
                    label: "",
                  })),
                );
              }
            },
            value:
              JOB_SCREENING_QUESTION_INPUT_TYPE_OPTIONS.find(
                (option) => option.value === field.value,
              ) || null,
          }}
          comboInputProps={{ showClear: false }}
          error={fieldState.error?.message}
          required
        />
      )}
    />
  );
}
