"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { Controller, FormProvider, useForm, useWatch } from "react-hook-form";

import { Modal, ModalHeader, SelectWithLabel } from "@/components/common";
import { SwitchInput } from "@/components/common/switch-input";
import { TextareaWithLabel } from "@/components/common/textarea-with-label";
import { Button } from "@/components/ui/button";
import { DialogFooter } from "@/components/ui/dialog";
import { JobScreeningIdealAnswerInput } from "@/app/(home)/jobs/job-screening-ideal-answer-input";
import { JobScreeningOptionsField } from "@/app/(home)/jobs/job-screening-options-field";

import {
  JOB_SCREENING_MIN_OPTIONS,
  JOB_SCREENING_OPTION_RESPONSE_TYPES,
  JOB_SCREENING_QUESTION_INPUT_TYPE_OPTIONS,
  JOB_SCREENING_QUESTION_MAX_LENGTH,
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
import { cn } from "@/lib/utils";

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
  const form = useForm<JobScreeningQuestion>({
    resolver: zodResolver(jobScreeningQuestionSchema),
    defaultValues,
  });
  const {
    handleSubmit,
    control,
    reset,
    setValue,
    formState: { errors },
  } = form;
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

  return (
    <Modal {...props} className={hasOptions ? "sm:max-w-3xl" : "sm:max-w-lg"}>
      <ModalHeader
        title={`${operation} Screening Question`}
        subtitle="Write a question for applicants to answer"
      />

      <FormProvider {...form}>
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
                            JOB_SCREENING_OPTION_RESPONSE_TYPES.includes(
                              field.value,
                            );
                          const isOptionType =
                            JOB_SCREENING_OPTION_RESPONSE_TYPES.includes(
                              option.value,
                            );
                          field.onChange(option.value);
                          setValue("minValue", null);
                          setValue("maxValue", null);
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
                        value:
                          JOB_SCREENING_QUESTION_INPUT_TYPE_OPTIONS.find(
                            (option) => option.value === field.value,
                          ) || null,
                      }}
                      error={fieldState.error?.message}
                    />
                  )}
                />
              )}

              <JobScreeningIdealAnswerInput
                key={questionInputType}
                questionInputType={questionInputType}
              />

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

            {hasOptions && (
              <div>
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
                      error={
                        errors.options?.message ?? errors.idealAnswers?.message
                      }
                      optionErrors={(field.value ?? []).map(
                        (_, index) => errors.options?.[index]?.label?.message,
                      )}
                    />
                  )}
                />
              </div>
            )}
          </div>

          <DialogFooter>
            <Button type="submit" loading={isSaving}>
              {operation}
            </Button>
          </DialogFooter>
        </form>
      </FormProvider>
    </Modal>
  );
}
