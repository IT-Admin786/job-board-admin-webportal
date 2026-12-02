"use client";

import { useMutation, useQuery } from "@tanstack/react-query";
import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

import {
  AddedScreeningQuestions,
  ConfirmModal,
  ScreeningQuestionChips,
} from "@/components/common";
import { PageHeading } from "@/components/common/page-heading";
import { SearchBox } from "@/components/common/search-box";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { FieldError } from "@/components/ui/field";
import { JobProfileQuestionModal } from "@/app/(home)/job-profiles/[jobProfileId]/questions/job-profile-question-modal";
import { ScreeningQuestionModal } from "@/app/(home)/screening-questions/screening-question-modal";

import { fetchAllPages } from "@/lib/api/common";
import {
  createJobProfileScreeningQuestion,
  deleteJobProfileScreeningQuestion,
  getJobProfileScreeningQuestionsClient,
  updateJobProfileScreeningQuestion,
} from "@/lib/api/job-and-applications/job-profile-screening-questions";
import { PATHS } from "@/lib/constants";
import { JOB_SCREENING_QUESTIONS_FETCH_LIMIT } from "@/lib/constants/jobs-and-applications";
import {
  JobProfileScreeningQuestionData,
  JobProfileScreeningQuestionFormValues,
} from "@/lib/schemas/jobs-and-applications";
import { getApiMessage } from "@/lib/utils/common";
import {
  getJobProfileScreeningQuestionFromScreeningQuestion,
  toJobProfileScreeningQuestionFormValues,
  toJobProfileScreeningQuestionPayload,
} from "@/lib/utils/jobs-and-applications";
import { useScreeningQuestionLibrary } from "@/hooks/use-screening-question-library";

function getLibraryEmptyText(libraryCount: number, searchQuery: string) {
  if (libraryCount === 0) return "No active questions in the library yet.";
  if (searchQuery) return "No questions match your search.";
  return "Every library question has been added.";
}

interface QuestionModalState {
  defaultValues: JobProfileScreeningQuestionFormValues;
  isEdit: boolean;
}

interface JobProfileQuestionsProps {
  jobProfileId: string;
  jobProfileName?: string;
  initialQuestionsResponse: ApiPaginationResponse<JobProfileScreeningQuestionData>;
}

export function JobProfileQuestions({
  jobProfileId,
  jobProfileName,
  initialQuestionsResponse,
}: JobProfileQuestionsProps) {
  const router = useRouter();
  const [modalState, setModalState] = useState<QuestionModalState | null>(null);
  const [deleteQuestion, setDeleteQuestion] =
    useState<JobProfileScreeningQuestionFormValues | null>(null);
  const [isCustomQuestionOpen, setIsCustomQuestionOpen] = useState(false);
  const [search, setSearch] = useState("");
  const { activeScreeningQuestions, error: libraryError } =
    useScreeningQuestionLibrary();

  const { data: jobProfileQuestionsResponse, refetch } = useQuery({
    queryKey: ["job-profile-screening-questions", jobProfileId],
    queryFn: () =>
      fetchAllPages(
        (pageQuery) =>
          getJobProfileScreeningQuestionsClient({ jobProfileId, ...pageQuery }),
        JOB_SCREENING_QUESTIONS_FETCH_LIMIT,
      ),
    initialData: initialQuestionsResponse,
  });
  const areQuestionsLoaded = Boolean(jobProfileQuestionsResponse?.success);
  const questions = (jobProfileQuestionsResponse?.data ?? []).map(
    toJobProfileScreeningQuestionFormValues,
  );
  const searchQuery = search.trim().toLowerCase();
  const matchingScreeningQuestions = activeScreeningQuestions.filter(
    ({ label, question }) =>
      `${label} ${question}`.toLowerCase().includes(searchQuery),
  );
  const error =
    jobProfileQuestionsResponse && !jobProfileQuestionsResponse.success
      ? getApiMessage(jobProfileQuestionsResponse)
      : libraryError;

  const handleMutationResponse = async (
    response: ApiResponse<unknown>,
    closeModal: () => void,
  ) => {
    if (!response.success) {
      toast.error(getApiMessage(response));
      return;
    }
    toast.success(getApiMessage(response));
    closeModal();
    await refetch();
  };

  const { mutateAsync: saveQuestion } = useMutation({
    mutationFn: (
      values: JobProfileScreeningQuestionFormValues,
    ): Promise<ApiResponse<unknown>> => {
      const { jobProfileScreeningQuestionId } = values;
      const payload = toJobProfileScreeningQuestionPayload(
        jobProfileId,
        values,
      );

      return jobProfileScreeningQuestionId
        ? updateJobProfileScreeningQuestion({
            jobProfileScreeningQuestionId,
            jobProfileScreeningQuestion: payload,
          })
        : createJobProfileScreeningQuestion(payload);
    },
    onSuccess: (response) =>
      handleMutationResponse(response, () => setModalState(null)),
  });

  const { mutateAsync: removeQuestion, isPending: isDeleting } = useMutation({
    mutationFn: deleteJobProfileScreeningQuestion,
    onSuccess: (response) =>
      handleMutationResponse(response, () => setDeleteQuestion(null)),
  });

  const onSave = async (values: JobProfileScreeningQuestionFormValues) => {
    await saveQuestion(values);
  };

  const onDeleteConfirm = async () => {
    const jobProfileScreeningQuestionId =
      deleteQuestion?.jobProfileScreeningQuestionId;
    if (!jobProfileScreeningQuestionId) return;

    await removeQuestion(jobProfileScreeningQuestionId);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-start gap-3">
        <Button
          variant="ghost"
          size="icon"
          aria-label="Back to job profiles"
          onClick={() => router.push(PATHS.JOBS_AND_APPLICATIONS.JOB_PROFILES)}
        >
          <ArrowLeft className="size-4" />
        </Button>
        <div>
          <PageHeading>{jobProfileName ?? "Job Profile"}</PageHeading>
          <div className="text-muted-foreground">
            Choose the screening questions applicants of this job profile are
            asked.
          </div>
        </div>
      </div>

      {error && (
        <FieldError>{error} Please refresh the page to try again.</FieldError>
      )}

      <Card className="p-4">
        <CardHeader>
          <CardTitle className="font-medium">Screening Questions</CardTitle>
          <CardDescription className="text-muted-foreground text-sm">
            Click a question to add it to this job profile. Applicants who
            don&apos;t match an essential question are automatically rejected.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-8">
          {areQuestionsLoaded && (
            <>
              <SearchBox
                placeholder="Search questions..."
                className="max-w-none"
                onSearch={setSearch}
              />

              <ScreeningQuestionChips
                screeningQuestions={matchingScreeningQuestions}
                hiddenScreeningQuestionIds={questions.map(
                  ({ screeningQuestionId }) => screeningQuestionId,
                )}
                emptyText={getLibraryEmptyText(
                  activeScreeningQuestions.length,
                  searchQuery,
                )}
                onAddFromLibrary={(screeningQuestion) =>
                  setModalState({
                    defaultValues:
                      getJobProfileScreeningQuestionFromScreeningQuestion(
                        screeningQuestion,
                      ),
                    isEdit: false,
                  })
                }
                onAddCustom={() => setIsCustomQuestionOpen(true)}
              />
              <div className="space-y-4">
                <p className="text-md font-medium">
                  Added Questions ({questions.length})
                </p>
                {questions.length === 0 && (
                  <p className="text-muted-foreground rounded-lg border border-dashed p-6 text-center text-sm">
                    No questions added yet.
                  </p>
                )}
                {questions.length > 0 && (
                  <AddedScreeningQuestions
                    questions={questions}
                    showIdealAnswer={false}
                    getQuestionKey={({ screeningQuestionId }) =>
                      screeningQuestionId
                    }
                    onEdit={(question) =>
                      setModalState({ defaultValues: question, isEdit: true })
                    }
                    onDelete={setDeleteQuestion}
                  />
                )}
              </div>
            </>
          )}
        </CardContent>
      </Card>

      {isCustomQuestionOpen && (
        <ScreeningQuestionModal
          isOpen
          onClose={() => setIsCustomQuestionOpen(false)}
          onSaved={(screeningQuestionId, { question, inputType, options }) =>
            setModalState({
              defaultValues:
                getJobProfileScreeningQuestionFromScreeningQuestion({
                  screeningQuestionId,
                  question,
                  inputType,
                  options,
                }),
              isEdit: false,
            })
          }
        />
      )}

      {modalState && (
        <JobProfileQuestionModal
          isOpen
          isEdit={modalState.isEdit}
          defaultValues={modalState.defaultValues}
          onClose={() => setModalState(null)}
          onSave={onSave}
        />
      )}

      <ConfirmModal
        title="Remove this question from the job profile?"
        subtitle="Applicants of this job profile will no longer be asked it."
        confirmLabel="Remove"
        isOpen={deleteQuestion !== null}
        onClose={() => setDeleteQuestion(null)}
        onConfirm={onDeleteConfirm}
        variant="destructive"
        isLoading={isDeleting}
      />
    </div>
  );
}
