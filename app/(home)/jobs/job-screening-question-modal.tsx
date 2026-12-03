"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { Controller, FormProvider, useForm, useWatch } from "react-hook-form";

import { Modal, ModalHeader } from "@/components/common";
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
  JobScreeningQuestion,
  jobScreeningQuestionSchema,
} from "@/lib/schemas/jobs-and-applications";
import { ModalPropsWithoutChildren } from "@/lib/types";
import { cn } from "@/lib/utils";

interface JobScreeningQuestionModalProps extends ModalPropsWithoutChildren {
  defaultValues: JobScreeningQuestion;
  isEdit: boolean;
  isSaving: boolean;
  onSave: (question: JobScreeningQuestion) => Promise<void>;
}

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
  const isCustom = !defaultValues.screeningQuestionId;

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

              {isCustom && <JobScreeningResponseTypeSelect />}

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
