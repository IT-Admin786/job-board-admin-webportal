"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";

import { Modal, ModalHeader, SelectWithLabel } from "@/components/common";
import { DatePicker } from "@/components/common/date-picker";
import InputWithLabel from "@/components/common/input-with-label";
import { SwitchInput } from "@/components/common/switch-input";
import { TextareaWithLabel } from "@/components/common/textarea-with-label";
import { Button } from "@/components/ui/button";
import { DialogFooter } from "@/components/ui/dialog";
import { JobScreeningOptionsField } from "@/app/(home)/jobs/job-screening-options-field";

import { DateFormat } from "@/lib/constants";
import {
  JOB_SCREENING_MIN_OPTIONS,
  JOB_SCREENING_NUMERIC_RANGE_SEPARATOR,
  JOB_SCREENING_OPTION_RESPONSE_TYPES,
  JOB_SCREENING_QUESTION_MAX_LENGTH,
  JOB_SCREENING_RESPONSE_TYPE_OPTIONS,
  JOB_SCREENING_YES_NO_ANSWER_OPTIONS,
} from "@/lib/constants/jobs-and-applications";
import {
  JobScreeningQuestion,
  jobScreeningQuestionSchema,
} from "@/lib/schemas/jobs-and-applications";
import { ModalPropsWithoutChildren } from "@/lib/types";
import {
  JobScreeningQuestionInputTypeEnum,
  JobScreeningYesNoAnswerEnum,
} from "@/lib/types/jobs-and-applications";
import { cn, safeDateFormat } from "@/lib/utils";
import { onlyPositiveInteger } from "@/lib/utils/validation/number-validation";

type JobScreeningQuestionModalProps = ModalPropsWithoutChildren & {
  defaultValues: JobScreeningQuestion;
  isEdit: boolean;
  isSaving: boolean;
  onSave: (question: JobScreeningQuestion) => Promise<void>;
};

export function JobScreeningQuestionModal({
  defaultValues,
  isEdit,
  isSaving,
  onSave,
  ...props
}: JobScreeningQuestionModalProps) {
  const {
    handleSubmit,
    control,
    reset,
    setValue,
    formState: { errors },
  } = useForm<JobScreeningQuestion>({
    resolver: zodResolver(jobScreeningQuestionSchema),
    defaultValues,
  });
  const [questionInputType, idealAnswers] = useWatch({
    control,
    name: ["questionInputType", "idealAnswers"],
  });
  const operation = isEdit ? "Update" : "Add";
  const hasOptions =
    JOB_SCREENING_OPTION_RESPONSE_TYPES.includes(questionInputType);
  const isCustom = !defaultValues.jobScreeningQuestionTypeId;

  useEffect(() => {
    if (props.isOpen) {
      reset(defaultValues);
    }
  }, [defaultValues, props.isOpen, reset]);

  const optionsField = hasOptions && (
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
          isReadOnly={!isCustom}
          error={errors.options?.message ?? errors.idealAnswers?.message}
          optionErrors={(field.value ?? []).map(
            (_, index) => errors.options?.[index]?.label?.message,
          )}
        />
      )}
    />
  );

  return (
    <Modal {...props} className={hasOptions ? "sm:max-w-3xl" : "sm:max-w-lg"}>
      <ModalHeader
        title={`${operation} Screening Question`}
        subtitle="Write a question for applicants to answer"
      />

      <form className="space-y-4" onSubmit={handleSubmit(onSave)}>
        <div className={cn("grid gap-6", hasOptions && "md:grid-cols-2")}>
          <div className="flex flex-col gap-4">
            <Controller
              name="question"
              control={control}
              render={({ field, fieldState }) => (
                <TextareaWithLabel
                  label={`Question (${field.value.length}/${JOB_SCREENING_QUESTION_MAX_LENGTH})`}
                  textareaProps={{
                    ...field,
                    placeholder: "Enter your question here...",
                    maxLength: JOB_SCREENING_QUESTION_MAX_LENGTH,
                    autoComplete: "off",
                  }}
                  required
                  error={fieldState.error?.message}
                />
              )}
            />

            {isCustom && (
              <Controller
                name="questionInputType"
                control={control}
                render={({ field, fieldState }) => {
                  const option = JOB_SCREENING_RESPONSE_TYPE_OPTIONS.find(
                    (option) => option.value === field.value,
                  );
                  return (
                    <SelectWithLabel
                      label="Response Type"
                      placeholder="Select response type"
                      emptyText="No Response Types Found"
                      comboboxProps={{
                        autoComplete: "off",
                        items: JOB_SCREENING_RESPONSE_TYPE_OPTIONS,
                        onValueChange: (option) => {
                          if (!option) return;
                          const wasOptionType =
                            JOB_SCREENING_OPTION_RESPONSE_TYPES.includes(
                              field.value,
                            );
                          const isOptionType =
                            JOB_SCREENING_OPTION_RESPONSE_TYPES.includes(
                              option.value,
                            );
                          field.onChange(option.value);
                          if (!(wasOptionType && isOptionType)) {
                            setValue(
                              "idealAnswers",
                              option.value ===
                                JobScreeningQuestionInputTypeEnum.BOOLEAN
                                ? [
                                    {
                                      idealAnswer:
                                        JobScreeningYesNoAnswerEnum.YES,
                                    },
                                  ]
                                : [],
                            );
                          }
                          if (!isOptionType) {
                            setValue("options", []);
                          } else if (!wasOptionType) {
                            setValue(
                              "options",
                              Array.from(
                                { length: JOB_SCREENING_MIN_OPTIONS },
                                () => ({ value: "", label: "" }),
                              ),
                            );
                          }
                        },
                        value: option || null,
                      }}
                      error={fieldState.error?.message}
                    />
                  );
                }}
              />
            )}

            {questionInputType ===
              JobScreeningQuestionInputTypeEnum.NUMERIC && (
              <Controller
                name="idealAnswers"
                control={control}
                render={({ field, fieldState }) => {
                  const idealAnswer = field.value?.[0]?.idealAnswer ?? "";
                  const isRange = idealAnswer.includes(
                    JOB_SCREENING_NUMERIC_RANGE_SEPARATOR,
                  );
                  const [minValue = "", maxValue = ""] = idealAnswer.split(
                    JOB_SCREENING_NUMERIC_RANGE_SEPARATOR,
                  );
                  const setIdealAnswer = (
                    min: string,
                    max: string,
                    range: boolean,
                  ) => {
                    const value = range
                      ? `${min}${JOB_SCREENING_NUMERIC_RANGE_SEPARATOR}${max}`
                      : min;
                    field.onChange(value ? [{ idealAnswer: value }] : []);
                  };

                  return (
                    <>
                      <SwitchInput
                        orientation="horizontal"
                        label="Is Range"
                        checked={isRange}
                        onCheckedChange={(isChecked) =>
                          setIdealAnswer(minValue, "", isChecked)
                        }
                      />

                      <div
                        className={cn("grid gap-4", isRange && "grid-cols-2")}
                      >
                        <InputWithLabel
                          label="Minimum Value"
                          containerClassName="col-span-1 md:col-span-1 lg:col-span-1"
                          inputProps={{
                            value: minValue,
                            onChange: (e) =>
                              setIdealAnswer(e.target.value, maxValue, isRange),
                            type: "number",
                            placeholder: "e.g. 2",
                            autoComplete: "off",
                            onKeyDown: onlyPositiveInteger,
                          }}
                          required={isRange}
                          error={
                            isRange ? undefined : fieldState.error?.message
                          }
                        />

                        {isRange && (
                          <InputWithLabel
                            label="Maximum Value"
                            containerClassName="col-span-1 md:col-span-1 lg:col-span-1"
                            inputProps={{
                              value: maxValue,
                              onChange: (e) =>
                                setIdealAnswer(minValue, e.target.value, true),
                              type: "number",
                              placeholder: "e.g. 10",
                              autoComplete: "off",
                              onKeyDown: onlyPositiveInteger,
                            }}
                            required
                            error={fieldState.error?.message}
                          />
                        )}
                      </div>
                    </>
                  );
                }}
              />
            )}

            {questionInputType ===
              JobScreeningQuestionInputTypeEnum.BOOLEAN && (
              <Controller
                name="idealAnswers"
                control={control}
                render={({ field, fieldState }) => {
                  const option = JOB_SCREENING_YES_NO_ANSWER_OPTIONS.find(
                    (option) => option.value === field.value?.[0]?.idealAnswer,
                  );
                  return (
                    <SelectWithLabel
                      label="Ideal Answer"
                      placeholder="Select ideal answer"
                      emptyText="No Answers Found"
                      comboboxProps={{
                        autoComplete: "off",
                        items: JOB_SCREENING_YES_NO_ANSWER_OPTIONS,
                        onValueChange: (option) => {
                          field.onChange(
                            option ? [{ idealAnswer: option.value }] : [],
                          );
                        },
                        value: option || null,
                      }}
                      error={fieldState.error?.message}
                    />
                  );
                }}
              />
            )}

            {questionInputType === JobScreeningQuestionInputTypeEnum.DATE && (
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
            )}

            <Controller
              name="dealBreaker"
              control={control}
              render={({ field, fieldState }) => (
                <SwitchInput
                  orientation="horizontal"
                  className="rounded-lg border p-3"
                  label="Deal Breaker"
                  checked={field.value}
                  onCheckedChange={field.onChange}
                  error={fieldState.error?.message}
                />
              )}
            />
          </div>

          {hasOptions && <div>{optionsField}</div>}
        </div>

        <DialogFooter>
          <Button type="submit" loading={isSaving}>
            {operation}
          </Button>
        </DialogFooter>
      </form>
    </Modal>
  );
}
