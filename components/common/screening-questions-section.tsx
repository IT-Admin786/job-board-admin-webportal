"use client";

import { Pencil, Plus, Trash2 } from "lucide-react";

import { DetailField } from "@/components/common/detail-field";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FieldError, FieldLegend } from "@/components/ui/field";

import {
  JOB_SCREENING_OPTION_RESPONSE_TYPES,
  JOB_SCREENING_QUESTION_INPUT_TYPE_LABELS,
} from "@/lib/constants/jobs-and-applications";
import { ScreeningQuestionWithOptions } from "@/lib/schemas/jobs-and-applications";
import {
  getJobScreeningIdealAnswerLabel,
  JobScreeningQuestionSummary,
} from "@/lib/utils/jobs-and-applications";

interface ScreeningQuestionsSectionProps<
  Question extends JobScreeningQuestionSummary,
> {
  title: string;
  description: string;
  screeningQuestions: ScreeningQuestionWithOptions[];
  questions: Question[];
  error?: string;
  hiddenScreeningQuestionIds?: string[];
  showIdealAnswer?: boolean;
  getQuestionKey: (question: Question) => string;
  onAddFromLibrary: (screeningQuestion: ScreeningQuestionWithOptions) => void;
  onAddCustom?: () => void;
  onEdit: (question: Question, index: number) => void;
  onDelete: (question: Question, index: number) => void;
}

export function ScreeningQuestionsSection<
  Question extends JobScreeningQuestionSummary,
>({
  title,
  description,
  screeningQuestions,
  questions,
  error,
  hiddenScreeningQuestionIds = [],
  showIdealAnswer = true,
  getQuestionKey,
  onAddFromLibrary,
  onAddCustom,
  onEdit,
  onDelete,
}: ScreeningQuestionsSectionProps<Question>) {
  const availableScreeningQuestions = screeningQuestions.filter(
    ({ screeningQuestionId }) =>
      !hiddenScreeningQuestionIds.includes(screeningQuestionId),
  );

  return (
    <>
      <FieldLegend>
        {title}
        <p className="text-muted-foreground text-sm">{description}</p>
      </FieldLegend>

      {error && (
        <FieldError className="col-span-12">
          {error} Please refresh the page to try again.
        </FieldError>
      )}

      <div className="col-span-12 flex flex-wrap gap-2">
        {availableScreeningQuestions.map((screeningQuestion) => (
          <Button
            key={screeningQuestion.screeningQuestionId}
            type="button"
            variant="outline"
            size="sm"
            className="gap-1 rounded-full"
            onClick={() => onAddFromLibrary(screeningQuestion)}
          >
            <Plus size={14} />
            {screeningQuestion.label}
          </Button>
        ))}
        {onAddCustom && (
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="gap-1 rounded-full"
            onClick={onAddCustom}
          >
            <Plus size={14} />
            Custom Question
          </Button>
        )}
      </div>

      {questions.length > 0 && (
        <>
          <p className="col-span-12 text-sm font-medium">
            Added Questions ({questions.length})
          </p>

          <Accordion
            type="multiple"
            className="col-span-12 rounded-lg border px-4"
          >
            {questions.map((question, index) => {
              const key = getQuestionKey(question);

              return (
                <AccordionItem key={key} value={key}>
                  <div className="relative">
                    <AccordionTrigger className="items-center hover:no-underline">
                      <div className="flex min-w-0 flex-1 flex-col items-start gap-1 pr-20">
                        <Badge variant="secondary" className="text-xs">
                          {
                            JOB_SCREENING_QUESTION_INPUT_TYPE_LABELS[
                              question.questionInputType
                            ]
                          }
                        </Badge>
                        <span className="text-left">{question.question}</span>
                      </div>
                    </AccordionTrigger>
                    <div className="absolute top-1/2 right-6 flex -translate-y-1/2 gap-1">
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-sm"
                        className="text-muted-foreground"
                        onClick={() => onEdit(question, index)}
                        aria-label="Edit question"
                      >
                        <Pencil size={14} />
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-sm"
                        className="text-muted-foreground hover:text-destructive"
                        onClick={() => onDelete(question, index)}
                        aria-label="Remove question"
                      >
                        <Trash2 size={14} />
                      </Button>
                    </div>
                  </div>
                  <AccordionContent className="grid grid-cols-2 gap-3">
                    {JOB_SCREENING_OPTION_RESPONSE_TYPES.includes(
                      question.questionInputType,
                    ) && (
                      <DetailField
                        label="Options"
                        value={question.options
                          ?.map((option) => option.label)
                          .join(", ")}
                        className="col-span-2"
                      />
                    )}
                    {showIdealAnswer && (
                      <DetailField
                        label="Ideal Answer"
                        value={getJobScreeningIdealAnswerLabel(question)}
                      />
                    )}
                    <DetailField
                      label="Deal Breaker"
                      value={question.dealBreaker ? "Yes" : "No"}
                    />
                    <DetailField
                      label="Required"
                      value={question.isRequired ? "Yes" : "No"}
                    />
                  </AccordionContent>
                </AccordionItem>
              );
            })}
          </Accordion>
        </>
      )}
    </>
  );
}
