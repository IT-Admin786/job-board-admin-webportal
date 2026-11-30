"use client";

import { useState } from "react";
import { useFieldArray, useFormContext } from "react-hook-form";
import { toast } from "sonner";

import { ConfirmModal, ScreeningQuestionsSection } from "@/components/common";
import { JobScreeningQuestionModal } from "@/app/(home)/jobs/job-screening-question-modal";
import { useJobScreeningQuestionMutations } from "@/app/(home)/jobs/use-job-screening-question-mutations";

import { DEFAULT_API_ERROR_MESSAGE } from "@/lib/constants";
import {
  jobScreeningCustomQuestionDefaultValues,
  JobScreeningQuestion,
  JobScreeningQuestions,
} from "@/lib/schemas/jobs-and-applications";
import { getApiMessage } from "@/lib/utils/common";
import { getJobScreeningQuestionFromScreeningQuestion } from "@/lib/utils/jobs-and-applications";
import { useScreeningQuestionLibrary } from "@/hooks/use-screening-question-library";

interface ScreeningQuestionModalState {
  defaultValues: JobScreeningQuestion;
  index?: number;
}

interface JobScreeningQuestionsStepProps {
  jobId?: string;
}

export function JobScreeningQuestionsStep({
  jobId,
}: JobScreeningQuestionsStepProps) {
  const { activeScreeningQuestions, error } = useScreeningQuestionLibrary();
  const { control, getValues } = useFormContext<JobScreeningQuestions>();
  const { fields, append, update, remove } = useFieldArray({
    control,
    name: "screeningQuestions",
  });
  const [modalState, setModalState] =
    useState<ScreeningQuestionModalState | null>(null);
  const [deleteIndex, setDeleteIndex] = useState<number | null>(null);
  const { saveQuestion, deleteQuestion, isSaving, isDeleting } =
    useJobScreeningQuestionMutations(jobId);

  const openModal = (state: ScreeningQuestionModalState) => {
    setModalState(state);
  };

  const onSave = async (question: JobScreeningQuestion) => {
    const { message, savedQuestion } = await saveQuestion(question);
    if (!savedQuestion) {
      toast.error(message);
      return;
    }

    if (modalState?.index !== undefined) {
      update(modalState.index, savedQuestion);
    } else {
      append(savedQuestion);
    }
    toast.success(message);
    setModalState(null);
  };

  const onDeleteConfirm = async () => {
    if (deleteIndex === null) {
      toast.error(DEFAULT_API_ERROR_MESSAGE);
      return;
    }
    const { jobScreeningQuestionId } = getValues(
      `screeningQuestions.${deleteIndex}`,
    );
    if (jobScreeningQuestionId) {
      const response = await deleteQuestion(jobScreeningQuestionId);
      if (!response.success) {
        toast.error(getApiMessage(response) || DEFAULT_API_ERROR_MESSAGE);
        return;
      }
      toast.success(getApiMessage(response));
    }
    remove(deleteIndex);
    setDeleteIndex(null);
  };

  return (
    <>
      <ScreeningQuestionsSection
        title="Screening Questions"
        description="Help identify the most qualified applicants by asking targeted questions. Applicants must answer every deal breaker question."
        screeningQuestions={activeScreeningQuestions}
        questions={fields}
        error={error}
        getQuestionKey={(question) => question.id}
        onAddFromLibrary={(screeningQuestion) =>
          openModal({
            defaultValues:
              getJobScreeningQuestionFromScreeningQuestion(screeningQuestion),
          })
        }
        onAddCustom={() =>
          openModal({ defaultValues: jobScreeningCustomQuestionDefaultValues })
        }
        onEdit={(question, index) =>
          openModal({ defaultValues: question, index })
        }
        onDelete={(_, index) => setDeleteIndex(index)}
      />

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
