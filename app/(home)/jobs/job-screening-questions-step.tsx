"use client";

import { Pencil, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { useFieldArray, useFormContext } from "react-hook-form";
import { toast } from "sonner";

import { ConfirmModal, DetailField } from "@/components/common";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FieldError, FieldLegend } from "@/components/ui/field";
import { JobScreeningQuestionModal } from "@/app/(home)/jobs/job-screening-question-modal";
import { useJobScreeningQuestionMutations } from "@/app/(home)/jobs/use-job-screening-question-mutations";

import { JOB_SCREENING_RESPONSE_TYPE_LABELS } from "@/lib/constants/jobs-and-applications";
import {
  jobScreeningCustomQuestionDefaultValues,
  JobScreeningQuestion,
  JobScreeningQuestions,
} from "@/lib/schemas/jobs-and-applications";
import { JobScreeningQuestionsData } from "@/lib/types/jobs-and-applications";
import { getApiMessage } from "@/lib/utils/common";
import {
  getJobScreeningIdealAnswerLabel,
  getJobScreeningQuestionFromType,
} from "@/lib/utils/jobs-and-applications";

interface ScreeningQuestionModalState {
  defaultValues: JobScreeningQuestion;
  index?: number;
}

interface JobScreeningQuestionsStepProps {
  jobId?: string;
  screeningQuestionsData: JobScreeningQuestionsData;
}

export function JobScreeningQuestionsStep({
  jobId,
  screeningQuestionsData,
}: JobScreeningQuestionsStepProps) {
  const { types, typeOptions, error } = screeningQuestionsData;
  const { control, getValues } = useFormContext<JobScreeningQuestions>();
  const { fields, append, update, remove } = useFieldArray({
    control,
    name: "screeningQuestions",
  });
  const [modalState, setModalState] =
    useState<ScreeningQuestionModalState | null>(null);
  const [deleteIndex, setDeleteIndex] = useState<number | null>(null);
  const { saveQuestion, deleteQuestion, isSaving, isDeleting } =
    useJobScreeningQuestionMutations(jobId, typeOptions);

  const openModal = (state: ScreeningQuestionModalState) => {
    setModalState(state);
  };

  const onSave = async (question: JobScreeningQuestion) => {
    const result = await saveQuestion(question);
    if (result.jobScreeningQuestionId) {
      const savedQuestion = {
        ...question,
        jobScreeningQuestionId: result.jobScreeningQuestionId,
      };
      const index = modalState?.index ?? fields.length;
      if (modalState?.index !== undefined) {
        update(index, savedQuestion);
      } else {
        append(savedQuestion);
      }
      setModalState({ defaultValues: savedQuestion, index });
    }

    if (result.success) {
      toast.success(result.message);
      setModalState(null);
    } else {
      toast.error(result.message);
    }
  };

  const onDeleteConfirm = async () => {
    if (deleteIndex === null) return;
    const { jobScreeningQuestionId } = getValues(
      `screeningQuestions.${deleteIndex}`,
    );
    if (jobScreeningQuestionId) {
      const response = await deleteQuestion(jobScreeningQuestionId);
      if (!response.success) {
        toast.error(getApiMessage(response));
        return;
      }
      toast.success(getApiMessage(response));
    }
    remove(deleteIndex);
    setDeleteIndex(null);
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

      {error && (
        <FieldError className="col-span-12">
          {error} Please refresh the page to try again.
        </FieldError>
      )}

      <div className="col-span-12 flex flex-wrap gap-2">
        {types.map((type) => (
          <Button
            key={type.jobScreeningQuestionTypeId}
            type="button"
            variant="outline"
            size="sm"
            className="gap-1 rounded-full"
            onClick={() =>
              openModal({
                defaultValues: getJobScreeningQuestionFromType(
                  type,
                  typeOptions,
                ),
              })
            }
          >
            <Plus size={14} />
            {type.name}
          </Button>
        ))}
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="gap-1 rounded-full"
          onClick={() =>
            openModal({
              defaultValues: jobScreeningCustomQuestionDefaultValues,
            })
          }
        >
          <Plus size={14} />
          Custom Question
        </Button>
      </div>

      {fields.length > 0 && (
        <p className="col-span-12 text-sm font-medium">
          Added Questions ({fields.length})
        </p>
      )}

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
                      {
                        JOB_SCREENING_RESPONSE_TYPE_LABELS[
                          question.responseType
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
                    onClick={() => setDeleteIndex(index)}
                    aria-label="Remove question"
                  >
                    <Trash2 size={14} />
                  </Button>
                </div>
              </div>
              <AccordionContent className="grid grid-cols-2 gap-3">
                {question.options && (
                  <DetailField
                    label="Options"
                    value={question.options.join(", ")}
                    className="col-span-2"
                  />
                )}
                <DetailField
                  label="Ideal Answer"
                  value={getJobScreeningIdealAnswerLabel(question)}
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
          isSaving={isSaving}
          onSave={onSave}
        />
      )}

      <ConfirmModal
        title="Delete this screening question?"
        subtitle="Applicants will no longer be asked this question. This cannot be undone."
        confirmLabel="Delete"
        isOpen={deleteIndex !== null}
        onClose={() => setDeleteIndex(null)}
        onConfirm={onDeleteConfirm}
        variant="destructive"
        isLoading={isDeleting}
      />
    </>
  );
}
