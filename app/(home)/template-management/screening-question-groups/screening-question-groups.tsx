"use client";

import { skipToken, useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";

import {
  ConfirmModal,
  ScreeningQuestionsSection,
  SelectWithLabel,
} from "@/components/common";
import { PageHeading } from "@/components/common/page-heading";
import { Card, CardContent } from "@/components/ui/card";
import { ScreeningQuestionGroupModal } from "@/app/(home)/template-management/screening-question-groups/screening-question-group-modal";
import { ScreeningQuestionModal } from "@/app/(home)/template-management/screening-questions/screening-question-modal";

import {
  createJobProfileScreeningQuestion,
  deleteJobProfileScreeningQuestion,
  getJobProfileScreeningQuestionsClient,
  updateJobProfileScreeningQuestion,
} from "@/lib/api/job-and-applications/job-profile-screening-questions";
import {
  getJobProfileByIdClient,
  getJobProfilesClient,
} from "@/lib/api/job-and-applications/job-profiles";
import { JOB_SCREENING_QUESTIONS_FETCH_LIMIT } from "@/lib/constants/jobs-and-applications";
import { idSchema } from "@/lib/schemas/common";
import {
  ApiJobProfile,
  JobProfileScreeningQuestionFormValues,
} from "@/lib/schemas/jobs-and-applications";
import { getApiMessage } from "@/lib/utils/common";
import {
  getJobProfileScreeningQuestionFromScreeningQuestion,
  toJobProfileScreeningQuestionFormValues,
} from "@/lib/utils/jobs-and-applications";
import { useApiSelect } from "@/hooks/use-api-select";
import { useScreeningQuestionLibrary } from "@/hooks/use-screening-question-library";
import { useQueryParams } from "@/hooks/use-search-params";

interface QuestionModalState {
  defaultValues: JobProfileScreeningQuestionFormValues;
  isEdit: boolean;
}

export function ScreeningQuestionGroups() {
  const { searchParams, setParams } = useQueryParams();
  const jobProfileIdParam = idSchema().safeParse(
    searchParams.get("jobProfileId"),
  );
  const jobProfileId = jobProfileIdParam.success ? jobProfileIdParam.data : "";
  const [modalState, setModalState] = useState<QuestionModalState | null>(null);
  const [deleteQuestion, setDeleteQuestion] =
    useState<JobProfileScreeningQuestionFormValues | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isCustomQuestionOpen, setIsCustomQuestionOpen] = useState(false);
  const {
    isLibraryReady,
    screeningQuestions,
    activeScreeningQuestions,
    error: libraryError,
  } = useScreeningQuestionLibrary();

  const { data: initialJobProfileResponse } = useQuery({
    queryKey: ["job-profile-screening-questions-job-profile", jobProfileId],
    queryFn: jobProfileId
      ? () => getJobProfileByIdClient(jobProfileId)
      : skipToken,
    staleTime: Infinity,
  });

  const {
    selectOptions: jobProfileOptions,
    selectedOption: selectedJobProfileOption,
    handleSelectItem: selectJobProfile,
    isLoading: areJobProfilesLoading,
    setSearch: setJobProfileSearch,
    onScroll: onJobProfileListScroll,
  } = useApiSelect<ApiJobProfile>({
    queryKey: ["job-profile-screening-questions-job-profiles-dropdown"],
    fetchFunction: getJobProfilesClient,
    objectToSelectOption: (jobProfile) => ({
      label: jobProfile.name,
      value: jobProfile.jobProfileId,
    }),
    defaultItem: initialJobProfileResponse?.data,
  });

  const { data: jobProfileQuestionsResponse, refetch } = useQuery({
    queryKey: ["job-profile-screening-questions", jobProfileId],
    queryFn: jobProfileId
      ? () =>
          getJobProfileScreeningQuestionsClient({
            jobProfileId,
            limit: JOB_SCREENING_QUESTIONS_FETCH_LIMIT,
          })
      : skipToken,
  });
  const questions = isLibraryReady
    ? toJobProfileScreeningQuestionFormValues(
        jobProfileQuestionsResponse?.data ?? [],
        screeningQuestions,
      )
    : [];
  const error =
    jobProfileQuestionsResponse && !jobProfileQuestionsResponse.success
      ? getApiMessage(jobProfileQuestionsResponse)
      : libraryError;

  const onSave = async ({
    jobProfileScreeningQuestionId,
    screeningQuestionId,
    dealBreaker,
    isRequired,
  }: JobProfileScreeningQuestionFormValues) => {
    const payload = {
      jobProfileId,
      screeningQuestionId,
      dealBreaker,
      isRequired,
    };
    const response = jobProfileScreeningQuestionId
      ? await updateJobProfileScreeningQuestion({
          jobProfileScreeningQuestionId,
          jobProfileScreeningQuestion: payload,
        })
      : await createJobProfileScreeningQuestion(payload);

    if (!response.success) {
      toast.error(getApiMessage(response));
      return;
    }
    toast.success(getApiMessage(response));
    setModalState(null);
    await refetch();
  };

  const onDeleteConfirm = async () => {
    const jobProfileScreeningQuestionId =
      deleteQuestion?.jobProfileScreeningQuestionId;
    if (!jobProfileScreeningQuestionId) return;

    setIsDeleting(true);
    const response = await deleteJobProfileScreeningQuestion(
      jobProfileScreeningQuestionId,
    );
    setIsDeleting(false);

    if (!response.success) {
      toast.error(getApiMessage(response));
      return;
    }
    toast.success(getApiMessage(response));
    setDeleteQuestion(null);
    await refetch();
  };

  return (
    <div className="space-y-4">
      <div>
        <PageHeading>Screening Question Groups</PageHeading>
        <div className="text-muted-foreground">
          Choose the library questions applicants of each job profile are asked.
        </div>
      </div>

      <Card className="p-4">
        <CardContent className="space-y-4">
          <SelectWithLabel
            label="Job Profile"
            placeholder="Select a job profile"
            emptyText="No Job Profiles Found"
            isLoading={areJobProfilesLoading}
            loadingText="Loading Job Profiles..."
            comboboxProps={{
              items: jobProfileOptions,
              filteredItems: jobProfileOptions,
              onValueChange: (option) => {
                selectJobProfile(option?.value);
                setParams({ jobProfileId: String(option?.value ?? "") });
              },
              value:
                selectedJobProfileOption ??
                jobProfileOptions.find(
                  (option) => option.value === jobProfileId,
                ) ??
                null,
            }}
            comboboxListProps={{
              onScroll: onJobProfileListScroll,
              className: "max-h-40",
            }}
            comboInputProps={{
              showClear: false,
              onChange: (event) => setJobProfileSearch(event.target.value),
            }}
          />

          {jobProfileId && (
            <ScreeningQuestionsSection
              title="Screening Questions"
              description="Pick questions from the library for this job profile. Applicants must answer every deal breaker question."
              screeningQuestions={activeScreeningQuestions}
              questions={questions}
              error={error}
              showIdealAnswer={false}
              hiddenScreeningQuestionIds={questions.map(
                ({ screeningQuestionId }) => screeningQuestionId,
              )}
              getQuestionKey={({ screeningQuestionId }) => screeningQuestionId}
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
              onEdit={(question) =>
                setModalState({ defaultValues: question, isEdit: true })
              }
              onDelete={setDeleteQuestion}
            />
          )}
        </CardContent>
      </Card>

      {isCustomQuestionOpen && (
        <ScreeningQuestionModal
          isOpen
          onClose={() => setIsCustomQuestionOpen(false)}
          onSaved={(screeningQuestionId, { question, inputType, options }) =>
            setModalState({
              defaultValues: {
                screeningQuestionId,
                question,
                questionInputType: inputType,
                options: options.map(({ value, label }) => ({ value, label })),
                dealBreaker: false,
                isRequired: true,
              },
              isEdit: false,
            })
          }
        />
      )}

      {modalState && (
        <ScreeningQuestionGroupModal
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
