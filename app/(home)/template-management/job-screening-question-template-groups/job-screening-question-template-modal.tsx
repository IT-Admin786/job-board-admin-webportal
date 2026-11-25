"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, FormProvider, useForm, useWatch } from "react-hook-form";

import { Modal, ModalHeader } from "@/components/common";
import InputWithLabel from "@/components/common/input-with-label";
import { SwitchInput } from "@/components/common/switch-input";
import { TextareaWithLabel } from "@/components/common/textarea-with-label";
import { Button } from "@/components/ui/button";
import { DialogFooter } from "@/components/ui/dialog";
import { JobScreeningIdealAnswerInput } from "@/app/(home)/jobs/job-screening-ideal-answer-input";
import { JobScreeningOptionsField } from "@/app/(home)/jobs/job-screening-options-field";
import { JobScreeningResponseTypeSelect } from "@/app/(home)/jobs/job-screening-response-type-select";

import {
  JOB_SCREENING_OPTION_RESPONSE_TYPES,
  JOB_SCREENING_QUESTION_MAX_LENGTH,
} from "@/lib/constants/jobs-and-applications";
import {
  JobScreeningQuestionTemplateFormValues,
  jobScreeningQuestionTemplateSchema,
} from "@/lib/schemas/template-management/job-screening-question-template";
import { ModalPropsWithoutChildren } from "@/lib/types";
import { JobScreeningQuestionInputTypeEnum } from "@/lib/types/jobs-and-applications";
import { cn } from "@/lib/utils";
import { onlyPositiveInteger } from "@/lib/utils/validation/number-validation";

interface JobScreeningQuestionTemplateModalProps extends ModalPropsWithoutChildren {
  defaultValues: JobScreeningQuestionTemplateFormValues;
  isEdit: boolean;
  onSave: (template: JobScreeningQuestionTemplateFormValues) => Promise<void>;
}

export function JobScreeningQuestionTemplateModal({
  defaultValues,
  isEdit,
  onSave,
  ...props
}: JobScreeningQuestionTemplateModalProps) {
  const form = useForm<JobScreeningQuestionTemplateFormValues>({
    resolver: zodResolver(jobScreeningQuestionTemplateSchema),
    defaultValues,
  });
  const {
    handleSubmit,
    control,
    setValue,
    formState: { errors, isSubmitting },
  } = form;
  const [questionInputType, idealAnswers] = useWatch({
    control,
    name: ["questionInputType", "idealAnswers"],
  });
  const operation = isEdit ? "Update" : "Add";
  const hasOptions =
    JOB_SCREENING_OPTION_RESPONSE_TYPES.includes(questionInputType);
  const isCustom = !defaultValues.jobScreeningQuestionTypeId;
  const isNumeric =
    questionInputType === JobScreeningQuestionInputTypeEnum.NUMERIC;

  return (
    <Modal {...props} className={hasOptions ? "sm:max-w-3xl" : "sm:max-w-lg"}>
      <ModalHeader
        title={`${operation} Screening Question Template`}
        subtitle="Write a reusable question for job applicants"
      />

      <FormProvider {...form}>
        <form
          className="space-y-4"
          autoComplete="off"
          onSubmit={handleSubmit(onSave)}
        >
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
                      placeholder: "e.g. Are you comfortable working weekends?",
                      maxLength: JOB_SCREENING_QUESTION_MAX_LENGTH,
                      autoComplete: "off",
                    }}
                    required
                    error={fieldState.error?.message}
                  />
                )}
              />

              {isCustom && <JobScreeningResponseTypeSelect />}

              {isNumeric ? (
                <Controller
                  name="idealAnswers"
                  control={control}
                  render={({ field, fieldState }) => (
                    <InputWithLabel
                      label="Ideal Answer"
                      inputProps={{
                        type: "number",
                        min: 0,
                        value: field.value?.[0]?.idealAnswer ?? "",
                        onChange: (event) =>
                          field.onChange(
                            event.target.value
                              ? [{ idealAnswer: event.target.value }]
                              : [],
                          ),
                        onBlur: field.onBlur,
                        onKeyDown: onlyPositiveInteger,
                        placeholder: "e.g. 5",
                        autoComplete: "off",
                      }}
                      error={fieldState.error?.message}
                    />
                  )}
                />
              ) : (
                <JobScreeningIdealAnswerInput
                  key={questionInputType}
                  questionInputType={questionInputType}
                />
              )}

              <Controller
                name="score"
                control={control}
                render={({ field, fieldState }) => (
                  <InputWithLabel
                    label="Score"
                    inputProps={{
                      ...field,
                      value: field.value ?? "",
                      onChange: (event) =>
                        field.onChange(
                          event.target.value === ""
                            ? null
                            : Number(event.target.value),
                        ),
                      type: "number",
                      min: 0,
                      onKeyDown: onlyPositiveInteger,
                      placeholder: "e.g. 10",
                      autoComplete: "off",
                    }}
                    required
                    error={fieldState.error?.message}
                  />
                )}
              />

              <div className="flex gap-4">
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

                <Controller
                  name="isRequired"
                  control={control}
                  render={({ field, fieldState }) => (
                    <SwitchInput
                      orientation="horizontal"
                      className="rounded-lg border p-3"
                      label="Required"
                      checked={field.value}
                      onCheckedChange={field.onChange}
                      error={fieldState.error?.message}
                    />
                  )}
                />
              </div>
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
            <Button type="submit" loading={isSubmitting}>
              {operation}
            </Button>
          </DialogFooter>
        </form>
      </FormProvider>
    </Modal>
  );
}
