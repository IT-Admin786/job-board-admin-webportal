"use client";

import { Controller, useFormContext } from "react-hook-form";

import { ChoiceCardGroup, DetailField } from "@/components/common";

import {
  JOB_SCREENING_DEAL_BREAKER_OPTIONS,
  JOB_SCREENING_RESPONSE_TYPE_LABELS,
} from "@/lib/constants/jobs-and-applications";
import { JobScreeningQuestion } from "@/lib/schemas/jobs-and-applications";
import { JobScreeningYesNoAnswerEnum } from "@/lib/types/jobs-and-applications";
import { getJobScreeningIdealAnswerLabel } from "@/lib/utils/jobs-and-applications";

export function JobScreeningQuestionDealBreakerStep() {
  const { control, getValues } = useFormContext<JobScreeningQuestion>();
  const question = getValues();

  return (
    <div className="flex flex-col gap-6">
      <Controller
        name="isEssential"
        control={control}
        render={({ field, fieldState }) => (
          <ChoiceCardGroup
            ariaLabel="Is this question a deal breaker?"
            options={JOB_SCREENING_DEAL_BREAKER_OPTIONS}
            value={
              field.value
                ? JobScreeningYesNoAnswerEnum.YES
                : JobScreeningYesNoAnswerEnum.NO
            }
            onValueChange={(answer) =>
              field.onChange(answer === JobScreeningYesNoAnswerEnum.YES)
            }
            error={fieldState.error?.message}
          />
        )}
      />

      <section
        aria-label="Question summary"
        className="grid gap-4 rounded-lg border bg-muted/30 p-4 sm:grid-cols-2"
      >
        <DetailField
          label="Question"
          value={question.question}
          className="sm:col-span-2"
        />
        <DetailField
          label="How Applicants Answer"
          value={JOB_SCREENING_RESPONSE_TYPE_LABELS[question.responseType]}
        />
        <DetailField
          label="Ideal Answer"
          value={getJobScreeningIdealAnswerLabel(question)}
        />
      </section>
    </div>
  );
}
