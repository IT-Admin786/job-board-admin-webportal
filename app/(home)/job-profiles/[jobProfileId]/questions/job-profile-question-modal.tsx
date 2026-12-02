"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, FormProvider, useForm, useWatch } from "react-hook-form";

import { Modal, ModalHeader } from "@/components/common";
import { DetailField } from "@/components/common/detail-field";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { DialogFooter } from "@/components/ui/dialog";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { JobProfileQuestionIdealAnswerFields } from "@/app/(home)/job-profiles/[jobProfileId]/questions/job-profile-question-ideal-answer-fields";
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

interface JobProfileQuestionModalProps extends ModalPropsWithoutChildren {
  defaultValues: JobProfileScreeningQuestionFormValues;
  isEdit: boolean;
  onSave: (values: JobProfileScreeningQuestionFormValues) => Promise<void>;
}

export function JobProfileQuestionModal({
  defaultValues,
  isEdit,
  onSave,
  ...props
}: JobProfileQuestionModalProps) {
  const form = useForm<JobProfileScreeningQuestionFormValues>({
    resolver: zodResolver(jobProfileScreeningQuestionSchema),
    defaultValues,
  });
  const {
    handleSubmit,
    control,
    setValue,
    formState: { isSubmitting, errors },
  } = form;
  const idealAnswers = useWatch({ control, name: "idealAnswers" });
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
        subtitle="Set the answer you want and how this question applies to the job profile"
      />

      <FormProvider {...form}>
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

              <JobProfileQuestionIdealAnswerFields
                questionInputType={questionInputType}
                disabled={isSubmitting}
              />

              <Controller
                name="dealBreaker"
                control={control}
                render={({ field }) => (
                  <div className="flex flex-col gap-2">
                    <Field orientation="horizontal" className="w-fit">
                      <Checkbox
                        id="essential-question"
                        checked={field.value}
                        disabled={isSubmitting}
                        onCheckedChange={(checked) =>
                          field.onChange(checked === true)
                        }
                      />
                      <FieldLabel htmlFor="essential-question">
                        This is an essential question
                      </FieldLabel>
                    </Field>
                    <FieldDescription>
                      Candidates that do not match the criteria will be
                      automatically rejected.
                    </FieldDescription>
                  </div>
                )}
              />
            </div>

            {hasOptions && (
              <div>
                <JobScreeningOptionsField
                  options={options}
                  idealAnswers={idealAnswers}
                  onIdealAnswersChange={(answers) =>
                    setValue("idealAnswers", answers, { shouldDirty: true })
                  }
                  error={errors.idealAnswers?.message}
                  isReadOnly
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
