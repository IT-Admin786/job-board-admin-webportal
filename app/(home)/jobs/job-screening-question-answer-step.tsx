"use client";

import { Controller, useFormContext, useWatch } from "react-hook-form";

import { ChoiceCardGroup } from "@/components/common";
import InputWithLabel from "@/components/common/input-with-label";
import { JobScreeningOptionsField } from "@/app/(home)/jobs/job-screening-options-field";

import {
  JOB_SCREENING_MIN_OPTIONS,
  JOB_SCREENING_NUMERIC_MATCH_OPTIONS,
  JOB_SCREENING_OPTION_RESPONSE_TYPES,
  JOB_SCREENING_RESPONSE_TYPE_OPTIONS,
  JOB_SCREENING_YES_NO_ANSWER_OPTIONS,
} from "@/lib/constants/jobs-and-applications";
import { JobScreeningQuestion } from "@/lib/schemas/jobs-and-applications";
import {
  JobScreeningNumericMatchEnum,
  JobScreeningResponseTypeEnum,
  JobScreeningYesNoAnswerEnum,
} from "@/lib/types/jobs-and-applications";
import { cn } from "@/lib/utils";
import { onlyPositiveInteger } from "@/lib/utils/validation/number-validation";

interface JobScreeningQuestionAnswerStepProps {
  isCustom: boolean;
}

export function JobScreeningQuestionAnswerStep({
  isCustom,
}: JobScreeningQuestionAnswerStepProps) {
  const {
    control,
    setValue,
    formState: { errors },
  } = useFormContext<JobScreeningQuestion>();
  const [responseType, idealAnswers, isRange] = useWatch({
    control,
    name: ["responseType", "idealAnswers", "isRange"],
  });
  const hasOptions = JOB_SCREENING_OPTION_RESPONSE_TYPES.includes(responseType);

  const changeResponseType = (
    nextResponseType: JobScreeningResponseTypeEnum,
  ) => {
    const wasOptionType = hasOptions;
    const isOptionType =
      JOB_SCREENING_OPTION_RESPONSE_TYPES.includes(nextResponseType);

    setValue("responseType", nextResponseType, { shouldDirty: true });
    setValue(
      "idealAnswer",
      nextResponseType === JobScreeningResponseTypeEnum.YES_NO
        ? JobScreeningYesNoAnswerEnum.YES
        : null,
    );
    setValue(
      "isRange",
      nextResponseType === JobScreeningResponseTypeEnum.NUMERIC ? false : null,
    );
    setValue("minValue", null);
    setValue("maxValue", null);
    if (!isOptionType) {
      setValue("options", null);
      setValue("idealAnswers", null);
    } else if (!wasOptionType) {
      setValue("options", Array(JOB_SCREENING_MIN_OPTIONS).fill(""));
    }
  };

  return (
    <div className="flex flex-col gap-6">
      {isCustom && (
        <ChoiceCardGroup
          label="How should applicants answer?"
          options={JOB_SCREENING_RESPONSE_TYPE_OPTIONS}
          value={responseType}
          onValueChange={changeResponseType}
          required
          error={errors.responseType?.message}
        />
      )}

      {responseType === JobScreeningResponseTypeEnum.YES_NO && (
        <Controller
          name="idealAnswer"
          control={control}
          render={({ field, fieldState }) => (
            <ChoiceCardGroup
              label="Which answer are you hoping for?"
              options={JOB_SCREENING_YES_NO_ANSWER_OPTIONS}
              value={field.value as JobScreeningYesNoAnswerEnum | null}
              onValueChange={field.onChange}
              required
              error={fieldState.error?.message}
            />
          )}
        />
      )}

      {responseType === JobScreeningResponseTypeEnum.NUMERIC && (
        <>
          <Controller
            name="isRange"
            control={control}
            render={({ field, fieldState }) => (
              <ChoiceCardGroup
                label="Which numbers count as a match?"
                options={JOB_SCREENING_NUMERIC_MATCH_OPTIONS}
                value={
                  field.value
                    ? JobScreeningNumericMatchEnum.RANGE
                    : JobScreeningNumericMatchEnum.MINIMUM
                }
                onValueChange={(match) => {
                  const isRangeMatch =
                    match === JobScreeningNumericMatchEnum.RANGE;
                  field.onChange(isRangeMatch);
                  if (!isRangeMatch) {
                    setValue("maxValue", null);
                  }
                }}
                error={fieldState.error?.message}
              />
            )}
          />

          <div className={cn("grid gap-4", isRange && "sm:grid-cols-2")}>
            <Controller
              name="minValue"
              control={control}
              render={({ field, fieldState }) => (
                <InputWithLabel
                  label={isRange ? "Lowest Value" : "Minimum Value"}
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
                  required={Boolean(isRange)}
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
                    label="Highest Value"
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
      )}

      {hasOptions && (
        <Controller
          name="options"
          control={control}
          render={({ field }) => (
            <JobScreeningOptionsField
              options={field.value ?? []}
              idealAnswers={idealAnswers ?? []}
              onOptionsChange={field.onChange}
              onIdealAnswersChange={(answers) =>
                setValue("idealAnswers", answers, { shouldDirty: true })
              }
              error={errors.options?.message ?? errors.idealAnswers?.message}
              optionErrors={(field.value ?? []).map(
                (_, index) => errors.options?.[index]?.message,
              )}
            />
          )}
        />
      )}
    </div>
  );
}
