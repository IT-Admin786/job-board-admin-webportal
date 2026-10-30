"use client";

import { Pencil, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { useFieldArray, useFormContext } from "react-hook-form";

import { DetailField } from "@/components/common";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FieldLegend } from "@/components/ui/field";
import { JobScreeningQuestionModal } from "@/app/(home)/jobs/job-screening-question-modal";

import {
  JOB_SCREENING_QUESTION_LABELS,
  JOB_SCREENING_RESPONSE_TYPE_LABELS,
} from "@/lib/constants/jobs-and-applications";
import {
  JobScreeningQuestion,
  jobScreeningQuestionDefaultValues,
  JobScreeningQuestions,
} from "@/lib/schemas/jobs-and-applications";
import {
  JobScreeningQuestionTypeEnum,
  JobScreeningResponseTypeEnum,
} from "@/lib/types/jobs-and-applications";
import { getJobScreeningAnswerOptions } from "@/lib/utils/jobs-and-applications";

interface ScreeningQuestionModalState {
  defaultValues: JobScreeningQuestion;
  index?: number;
}

function getIdealAnswerLabel(question: JobScreeningQuestion) {
  if (question.responseType === JobScreeningResponseTypeEnum.NUMERIC) {
    return question.idealAnswer || "-";
  }
  return (
    getJobScreeningAnswerOptions(question.responseType, question.options).find(
      (option) => option.value === question.idealAnswer,
    )?.label ?? "-"
  );
}

export function JobScreeningQuestionsStep() {
  const { control } = useFormContext<JobScreeningQuestions>();
  const { fields, append, update, remove } = useFieldArray({
    control,
    name: "screeningQuestions",
  });
  const [modalState, setModalState] =
    useState<ScreeningQuestionModalState | null>(null);

  const openModal = (state: ScreeningQuestionModalState) => {
    setModalState(state);
  };

  const onSave = (question: JobScreeningQuestion) => {
    if (modalState?.index !== undefined) {
      update(modalState.index, question);
    } else {
      append(question);
    }
  };

  return (
    <>
      <FieldLegend>
        Screening Questions
        <p className="text-muted-foreground text-sm">
          Help identify the most qualified applicants by asking targeted
          questions. Applicants must answer every deal breaker question.
        </p>
      </FieldLegend>

      <div className="col-span-12 flex flex-wrap gap-2">
        {Object.values(JobScreeningQuestionTypeEnum).map((type) => (
          <Button
            key={type}
            type="button"
            variant="outline"
            size="sm"
            className="gap-1 rounded-full"
            onClick={() =>
              openModal({
                defaultValues: jobScreeningQuestionDefaultValues[type],
              })
            }
          >
            <Plus size={14} />
            {JOB_SCREENING_QUESTION_LABELS[type]}
          </Button>
        ))}
      </div>

      {fields.length > 0 && (
        <Accordion
          type="multiple"
          className="col-span-12 rounded-lg border px-4"
        >
          {fields.map((question, index) => (
            <AccordionItem key={question.id} value={question.id}>
              <div className="relative">
                <AccordionTrigger className="items-center hover:no-underline">
                  <div className="flex min-w-0 flex-1 flex-col items-start gap-1 pr-20">
                    <Badge variant="secondary" className="text-xs">
                      {JOB_SCREENING_QUESTION_LABELS[question.type]}
                    </Badge>
                    <span className="truncate">{question.question}</span>
                  </div>
                </AccordionTrigger>
                <div className="absolute top-1/2 right-6 flex -translate-y-1/2 gap-1">
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    className="text-muted-foreground"
                    onClick={() =>
                      openModal({ defaultValues: question, index })
                    }
                    aria-label="Edit question"
                  >
                    <Pencil size={14} />
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    className="text-muted-foreground hover:text-destructive"
                    onClick={() => remove(index)}
                    aria-label="Remove question"
                  >
                    <Trash2 size={14} />
                  </Button>
                </div>
              </div>
              <AccordionContent className="grid grid-cols-2 gap-3">
                <DetailField
                  label="Question"
                  value={question.question}
                  className="col-span-2"
                />
                <DetailField
                  label="Response Type"
                  value={
                    JOB_SCREENING_RESPONSE_TYPE_LABELS[question.responseType]
                  }
                />
                {question.options && (
                  <DetailField
                    label="Options"
                    value={question.options.join(", ")}
                    className="col-span-2"
                  />
                )}
                {question.country && (
                  <DetailField label="Country" value={question.country} />
                )}
                <DetailField
                  label="Ideal Answer"
                  value={getIdealAnswerLabel(question)}
                />
                <DetailField
                  label="Deal Breaker"
                  value={question.isEssential ? "Yes" : "No"}
                />
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      )}

      {modalState && (
        <JobScreeningQuestionModal
          isOpen={Boolean(modalState)}
          onClose={() => setModalState(null)}
          defaultValues={modalState.defaultValues}
          isEdit={modalState.index !== undefined}
          onSave={onSave}
        />
      )}
    </>
  );
}
