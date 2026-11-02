"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { FormEvent, useEffect, useRef, useState } from "react";
import { Controller, FormProvider, useForm } from "react-hook-form";

import { InfoTooltip, Modal, ModalHeader } from "@/components/common";
import { TextareaWithLabel } from "@/components/common/textarea-with-label";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DialogFooter } from "@/components/ui/dialog";
import { JobScreeningQuestionAnswerStep } from "@/app/(home)/jobs/job-screening-question-answer-step";
import { JobScreeningQuestionDealBreakerStep } from "@/app/(home)/jobs/job-screening-question-deal-breaker-step";
import { JobScreeningQuestionStepIndicator } from "@/app/(home)/jobs/job-screening-question-step-indicator";

import {
  JOB_SCREENING_QUESTION_MAX_LENGTH,
  JOB_SCREENING_QUESTION_MODAL_STEPS,
  JOB_SCREENING_QUESTION_TEMPLATE_LABELS,
} from "@/lib/constants/jobs-and-applications";
import {
  JobScreeningQuestion,
  jobScreeningQuestionSchema,
} from "@/lib/schemas/jobs-and-applications";
import { ModalPropsWithoutChildren } from "@/lib/types";
import { JobScreeningQuestionTemplateEnum } from "@/lib/types/jobs-and-applications";
import { cn } from "@/lib/utils";

type JobScreeningQuestionModalProps = ModalPropsWithoutChildren & {
  defaultValues: JobScreeningQuestion;
  isEdit: boolean;
  onSave: (question: JobScreeningQuestion) => void;
};

const STEP_FIELDS: (keyof JobScreeningQuestion)[][] = [
  ["question"],
  [
    "responseType",
    "idealAnswer",
    "isRange",
    "minValue",
    "maxValue",
    "options",
    "idealAnswers",
  ],
  ["isEssential"],
];
const TOTAL_STEPS = JOB_SCREENING_QUESTION_MODAL_STEPS.length;

export function JobScreeningQuestionModal({
  defaultValues,
  isEdit,
  onSave,
  ...props
}: JobScreeningQuestionModalProps) {
  const form = useForm<JobScreeningQuestion>({
    resolver: zodResolver(jobScreeningQuestionSchema),
    defaultValues,
  });
  const { control, handleSubmit, reset, trigger } = form;
  const [step, setStep] = useState(1);
  const [isGoingBack, setIsGoingBack] = useState(false);
  const stepTopRef = useRef<HTMLDivElement>(null);

  const operation = isEdit ? "Update" : "Add";
  const template = defaultValues.template;
  const isCustom =
    !template || template === JobScreeningQuestionTemplateEnum.CUSTOM;
  const isLastStep = step === TOTAL_STEPS;
  const currentStep = JOB_SCREENING_QUESTION_MODAL_STEPS[step - 1];
  const stepDescription =
    isCustom && currentStep.customDescription
      ? currentStep.customDescription
      : currentStep.description;
  const isDescriptionInTooltip =
    currentStep.isDescriptionInTooltip ||
    (isCustom && currentStep.isCustomDescriptionInTooltip);

  const goToStep = (nextStep: number) => {
    setIsGoingBack(nextStep < step);
    setStep(nextStep);
    requestAnimationFrame(() => {
      stepTopRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  };

  const goNext = async () => {
    const isStepValid = await trigger(STEP_FIELDS[step - 1]);
    if (isStepValid) goToStep(step + 1);
  };

  const onSubmit = (payload: JobScreeningQuestion) => {
    onSave(payload);
    props.onClose();
  };

  const onFormSubmit = (e: FormEvent<HTMLFormElement>) => {
    if (isLastStep) {
      handleSubmit(onSubmit)(e);
      return;
    }
    e.preventDefault();
    goNext();
  };

  useEffect(() => {
    if (props.isOpen) {
      reset(defaultValues);
    }
  }, [defaultValues, props.isOpen, reset]);

  return (
    <Modal {...props} className="scrollbar-thin sm:max-w-2xl">
      <div ref={stepTopRef} className="scroll-mt-6">
        <ModalHeader
          title={`${operation} Screening Question`}
          subtitle="Three short steps: the question, the answer you are looking for, and how much it counts."
        />
      </div>

      <JobScreeningQuestionStepIndicator step={step} />

      <FormProvider {...form}>
        <form className="flex flex-col gap-6" onSubmit={onFormSubmit}>
          <div
            key={step}
            className={cn(
              "flex flex-col gap-6 duration-500 animate-in fade-in motion-reduce:animate-none",
              isGoingBack ? "slide-in-from-left-12" : "slide-in-from-right-12",
            )}
          >
            <header className="flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-semibold">{currentStep.title}</h3>
                {isDescriptionInTooltip && (
                  <InfoTooltip
                    content={stepDescription}
                    ariaLabel="About this step"
                  />
                )}
              </div>
              {!isDescriptionInTooltip && (
                <p className="text-base leading-relaxed text-muted-foreground">
                  {stepDescription}
                </p>
              )}
            </header>

            {step === 1 && (
              <div className="flex flex-col gap-3">
                {template && !isCustom && (
                  <Badge variant="secondary" className="w-fit">
                    Starting from:{" "}
                    {JOB_SCREENING_QUESTION_TEMPLATE_LABELS[template]}
                  </Badge>
                )}
                <Controller
                  name="question"
                  control={control}
                  render={({ field, fieldState }) => (
                    <TextareaWithLabel
                      label={`Question (${field.value.length}/${JOB_SCREENING_QUESTION_MAX_LENGTH})`}
                      textareaProps={{
                        ...field,
                        placeholder:
                          "e.g. Do you hold a valid state teaching certificate?",
                        maxLength: JOB_SCREENING_QUESTION_MAX_LENGTH,
                        autoComplete: "off",
                        className: "text-base",
                      }}
                      required
                      error={fieldState.error?.message}
                    />
                  )}
                />
              </div>
            )}

            {step === 2 && (
              <JobScreeningQuestionAnswerStep isCustom={isCustom} />
            )}

            {step === 3 && <JobScreeningQuestionDealBreakerStep />}
          </div>

          <DialogFooter className={cn(step > 1 && "sm:justify-between")}>
            {step > 1 && (
              <Button
                type="button"
                variant="outline"
                size="lg"
                onClick={() => goToStep(step - 1)}
              >
                Back
              </Button>
            )}
            <Button type="submit" size="lg">
              {isLastStep
                ? `${operation} Question`
                : `Continue to ${JOB_SCREENING_QUESTION_MODAL_STEPS[step].label}`}
            </Button>
          </DialogFooter>
        </form>
      </FormProvider>
    </Modal>
  );
}
