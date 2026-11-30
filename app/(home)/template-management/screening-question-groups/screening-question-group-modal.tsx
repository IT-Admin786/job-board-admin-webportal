"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";

import { Modal, ModalHeader } from "@/components/common";
import { DetailField } from "@/components/common/detail-field";
import { SwitchInput } from "@/components/common/switch-input";
import { Button } from "@/components/ui/button";
import { DialogFooter } from "@/components/ui/dialog";
import { JobScreeningOptionsField } from "@/app/(home)/jobs/job-screening-options-field";

import {
  JOB_SCREENING_OPTION_RESPONSE_TYPES,
  JOB_SCREENING_QUESTION_INPUT_TYPE_LABELS,
} from "@/lib/constants/jobs-and-applications";
import {
  JobProfileScreeningQuestionFormValues,
  jobProfileScreeningQuestionSchema,
} from "@/lib/schemas/jobs-and-applications";
import { ModalPropsWithoutChildren } from "@/lib/types";
import { cn } from "@/lib/utils";

interface ScreeningQuestionGroupModalProps extends ModalPropsWithoutChildren {
  defaultValues: JobProfileScreeningQuestionFormValues;
  isEdit: boolean;
  onSave: (values: JobProfileScreeningQuestionFormValues) => Promise<void>;
}

export function ScreeningQuestionGroupModal({
  defaultValues,
  isEdit,
  onSave,
  ...props
}: ScreeningQuestionGroupModalProps) {
  const {
    handleSubmit,
    control,
    formState: { isSubmitting },
  } = useForm<JobProfileScreeningQuestionFormValues>({
    resolver: zodResolver(jobProfileScreeningQuestionSchema),
    defaultValues,
  });
  const { question, questionInputType, options } = defaultValues;
  const operation = isEdit ? "Update" : "Add";
  const hasOptions =
    JOB_SCREENING_OPTION_RESPONSE_TYPES.includes(questionInputType);

  return (
    <Modal
      {...props}
      onClose={() => !isSubmitting && props.onClose()}
      isDissmissable={!isSubmitting}
      className={hasOptions ? "sm:max-w-3xl" : "sm:max-w-lg"}
    >
      <ModalHeader
        title={`${operation} Screening Question`}
        subtitle="Choose how this question applies to the job profile"
      />

      <form
        className="space-y-4"
        autoComplete="off"
        onSubmit={handleSubmit(onSave)}
      >
        <div className={cn("grid gap-6", hasOptions && "md:grid-cols-2")}>
          <div className="flex flex-col gap-4">
            <DetailField label="Question" value={question} />
            <DetailField
              label="Response Type"
              value={
                JOB_SCREENING_QUESTION_INPUT_TYPE_LABELS[questionInputType]
              }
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
                    disabled={isSubmitting}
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
                    disabled={isSubmitting}
                    error={fieldState.error?.message}
                  />
                )}
              />
            </div>
          </div>

          {hasOptions && (
            <div>
              <JobScreeningOptionsField options={options} isReadOnly />
            </div>
          )}
        </div>

        <DialogFooter>
          <Button type="submit" loading={isSubmitting}>
            {operation}
          </Button>
        </DialogFooter>
      </form>
    </Modal>
  );
}
