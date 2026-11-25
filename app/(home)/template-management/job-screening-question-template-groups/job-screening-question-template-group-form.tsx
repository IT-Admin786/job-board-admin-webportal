"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { skipToken, useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

import {
  ConfirmModal,
  ScreeningQuestionsSection,
  SelectWithLabel,
} from "@/components/common";
import InputWithLabel from "@/components/common/input-with-label";
import { PageHeading } from "@/components/common/page-heading";
import { TextareaWithLabel } from "@/components/common/textarea-with-label";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardTitle,
} from "@/components/ui/card";
import { useJobScreeningQuestionTypesData } from "@/app/(home)/jobs/use-job-screening-question-types-data";
import { JobScreeningQuestionTemplateModal } from "@/app/(home)/template-management/job-screening-question-template-groups/job-screening-question-template-modal";
import { saveJobScreeningQuestionTemplate } from "@/app/(home)/template-management/job-screening-question-template-groups/save-job-screening-question-template";
import { saveJobScreeningQuestionTemplateGroup } from "@/app/(home)/template-management/job-screening-question-template-groups/save-job-screening-question-template-group";

import {
  getJobProfileByIdClient,
  getJobProfilesClient,
} from "@/lib/api/job-and-applications/job-profiles";
import { getJobScreeningQuestionTemplateById } from "@/lib/api/template-management/job-screening-question-templates";
import { PATHS } from "@/lib/constants";
import { ApiJobProfile } from "@/lib/schemas/jobs-and-applications/job-profile";
import {
  ApiJobScreeningQuestionTemplate,
  jobScreeningQuestionTemplateDefaultValue,
  JobScreeningQuestionTemplateFormValues,
} from "@/lib/schemas/template-management/job-screening-question-template";
import {
  ApiJobScreeningQuestionTemplateGroupDetail,
  jobScreeningQuestionTemplateGroupDefaultValue,
  JobScreeningQuestionTemplateGroupFormValues,
  jobScreeningQuestionTemplateGroupSchema,
} from "@/lib/schemas/template-management/job-screening-question-template-group";
import { getJobScreeningQuestionFromType } from "@/lib/utils/jobs-and-applications";
import {
  getJobScreeningQuestionTemplateIdealAnswerLabel,
  toJobScreeningQuestionTemplateFormValues,
  toJobScreeningQuestionTemplateGroupFormValues,
} from "@/lib/utils/template-management";
import { useApiSelect } from "@/hooks/use-api-select";

interface QuestionModalState {
  defaultValues: JobScreeningQuestionTemplateFormValues;
  index?: number;
}

interface JobScreeningQuestionTemplateGroupFormProps {
  defaultValues?: ApiJobScreeningQuestionTemplateGroupDetail;
}

export function JobScreeningQuestionTemplateGroupForm({
  defaultValues,
}: JobScreeningQuestionTemplateGroupFormProps) {
  const isEdit = defaultValues !== undefined;
  const operation = isEdit ? "Update" : "Create";
  const router = useRouter();
  const { types, typeOptions, error } = useJobScreeningQuestionTypesData();
  const [questions, setQuestions] = useState<ApiJobScreeningQuestionTemplate[]>(
    () =>
      defaultValues?.items.map(
        ({ jobScreeningQuestionTemplate }) => jobScreeningQuestionTemplate,
      ) ?? [],
  );
  const [questionModalState, setQuestionModalState] =
    useState<QuestionModalState | null>(null);
  const [removeIndex, setRemoveIndex] = useState<number | null>(null);

  const {
    handleSubmit,
    control,
    formState: { isSubmitting },
  } = useForm<JobScreeningQuestionTemplateGroupFormValues>({
    resolver: zodResolver(jobScreeningQuestionTemplateGroupSchema),
    defaultValues: isEdit
      ? toJobScreeningQuestionTemplateGroupFormValues(defaultValues)
      : jobScreeningQuestionTemplateGroupDefaultValue,
  });

  const savedJobProfileId = defaultValues?.jobProfileId;
  const { data: jobProfileByIdResponse } = useQuery({
    queryKey: [
      "screening-question-template-group-job-profile-by-id",
      savedJobProfileId,
    ],
    queryFn: savedJobProfileId
      ? () => getJobProfileByIdClient(savedJobProfileId)
      : skipToken,
  });

  const {
    selectOptions: jobProfileOptions,
    selectedOption: selectedJobProfileOption,
    handleSelectItem: selectJobProfile,
    isLoading: areJobProfilesLoading,
    setSearch: setJobProfileSearch,
  } = useApiSelect<ApiJobProfile>({
    queryKey: ["screening-question-template-group-job-profiles-dropdown"],
    fetchFunction: getJobProfilesClient,
    objectToSelectOption: (obj) => ({
      label: obj.name,
      value: obj.jobProfileId,
    }),
    defaultItem: jobProfileByIdResponse?.data,
  });

  const navigateToList = () =>
    router.push(
      PATHS.TEMPLATE_MANAGEMENT.JOB_SCREENING_QUESTION_TEMPLATE_GROUPS,
    );

  const onSubmit = async (
    values: JobScreeningQuestionTemplateGroupFormValues,
  ) => {
    const result = await saveJobScreeningQuestionTemplateGroup(
      values,
      questions.map(
        ({ jobScreeningQuestionTemplateId }) => jobScreeningQuestionTemplateId,
      ),
      defaultValues,
    );

    if (!result.success) {
      toast.error(result.message);
      return;
    }

    toast.success(result.message);
    navigateToList();
  };

  const onQuestionSave = async (
    values: JobScreeningQuestionTemplateFormValues,
  ) => {
    const index = questionModalState?.index;
    const savedQuestion = index === undefined ? undefined : questions[index];
    const result = await saveJobScreeningQuestionTemplate(
      values,
      savedQuestion,
    );
    const templateResponse = result.jobScreeningQuestionTemplateId
      ? await getJobScreeningQuestionTemplateById(
          result.jobScreeningQuestionTemplateId,
        )
      : undefined;
    const template = templateResponse?.data;

    if (template) {
      setQuestions((current) =>
        index === undefined
          ? [...current, template]
          : current.map((question, questionIndex) =>
              questionIndex === index ? template : question,
            ),
      );
    }

    if (!result.success) {
      toast.error(result.message);
      return;
    }

    toast.success(result.message);
    setQuestionModalState(null);
  };

  const onRemoveConfirm = () => {
    setQuestions((current) =>
      current.filter((_, questionIndex) => questionIndex !== removeIndex),
    );
    setRemoveIndex(null);
  };

  return (
    <div className="space-y-4">
      <div>
        <PageHeading>{operation} Screening Question Group</PageHeading>
        <div className="text-muted-foreground">
          {isEdit
            ? "Update this group of screening questions."
            : "Group screening questions for a job profile."}
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} autoComplete="off">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 items-start">
          <Card className="p-4 h-auto col-span-1 ">
            <CardContent className="space-y-4">
              <div className="space-y-1">
                <CardTitle className="text-base">Group Details</CardTitle>
                <CardDescription>
                  Define the basic information for this screening question
                  group.{" "}
                </CardDescription>
              </div>
              <Controller
                name="jobProfileId"
                control={control}
                render={({ field, fieldState }) => (
                  <SelectWithLabel
                    label="Job Profile"
                    placeholder="Select a job profile"
                    emptyText="No Job Profiles Found"
                    isLoading={areJobProfilesLoading}
                    comboboxProps={{
                      items: jobProfileOptions,
                      filteredItems: jobProfileOptions,
                      onValueChange: (option) => {
                        field.onChange(option?.value ?? "");
                        selectJobProfile(option?.value);
                      },
                      value:
                        selectedJobProfileOption ??
                        jobProfileOptions.find(
                          (option) => option.value === field.value,
                        ) ??
                        null,
                      disabled: isEdit || isSubmitting,
                    }}
                    comboInputProps={{
                      showClear: false,
                      onChange: (event) =>
                        setJobProfileSearch(event.target.value),
                    }}
                    loadingText="Loading Job Profiles..."
                    error={fieldState.error?.message}
                    required
                  />
                )}
              />

              <Controller
                name="name"
                control={control}
                render={({ field, fieldState }) => (
                  <InputWithLabel
                    label="Group Name"
                    required
                    inputProps={{
                      ...field,
                      name: "screeningQuestionGroupName",
                      type: "text",
                      autoComplete: "off",
                      placeholder: "e.g. Weekend Availability",
                      disabled: isSubmitting,
                    }}
                    error={fieldState.error?.message}
                  />
                )}
              />

              <Controller
                name="description"
                control={control}
                render={({ field, fieldState }) => (
                  <TextareaWithLabel
                    label="Description"
                    textareaProps={{
                      ...field,
                      autoComplete: "off",
                      placeholder: "e.g. Questions about working on weekends",
                      disabled: isSubmitting,
                    }}
                    error={fieldState.error?.message}
                  />
                )}
              />
            </CardContent>
          </Card>

          <Card className="p-4 col-span-2">
            <CardContent className="space-y-4">
              <ScreeningQuestionsSection
                title="Screening Questions"
                description="Add the questions applicants of this job profile will be asked. Applicants must answer every deal breaker question."
                types={types}
                questions={questions}
                error={error}
                getQuestionKey={(question) =>
                  question.jobScreeningQuestionTemplateId
                }
                getIdealAnswerLabel={
                  getJobScreeningQuestionTemplateIdealAnswerLabel
                }
                onAddFromType={(type) =>
                  setQuestionModalState({
                    defaultValues: {
                      ...getJobScreeningQuestionFromType(type, typeOptions),
                      score: 0,
                    },
                  })
                }
                onAddCustom={() =>
                  setQuestionModalState({
                    defaultValues: jobScreeningQuestionTemplateDefaultValue,
                  })
                }
                onEdit={(question, index) =>
                  setQuestionModalState({
                    defaultValues:
                      toJobScreeningQuestionTemplateFormValues(question),
                    index,
                  })
                }
                onDelete={(_, index) => setRemoveIndex(index)}
              />
            </CardContent>
          </Card>
        </div>

        <div className="flex justify-end gap-2 mt-4">
          <Button
            type="button"
            variant="outline"
            disabled={isSubmitting}
            onClick={navigateToList}
          >
            Cancel
          </Button>
          <Button type="submit" loading={isSubmitting}>
            {operation}
          </Button>
        </div>
      </form>

      {questionModalState && (
        <JobScreeningQuestionTemplateModal
          isOpen
          isEdit={questionModalState.index !== undefined}
          defaultValues={questionModalState.defaultValues}
          onClose={() => setQuestionModalState(null)}
          onSave={onQuestionSave}
        />
      )}

      <ConfirmModal
        title="Remove this question from the group?"
        subtitle="It will be removed when you save the group."
        confirmLabel="Remove"
        isOpen={removeIndex !== null}
        onClose={() => setRemoveIndex(null)}
        onConfirm={onRemoveConfirm}
        variant="destructive"
      />
    </div>
  );
}
