"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

import { MultiSelectWithLabel, SelectWithLabel } from "@/components/common";
import InputWithLabel from "@/components/common/input-with-label";
import { PageHeading } from "@/components/common/page-heading";
import { TextareaWithLabel } from "@/components/common/textarea-with-label";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { FieldSet } from "@/components/ui/field";
import { saveJobScreeningQuestionTemplateGroup } from "@/app/(home)/template-management/job-screening-question-template-groups/save-job-screening-question-template-group";
import { JobScreeningQuestionTemplateModal } from "@/app/(home)/template-management/job-screening-question-templates/job-screening-question-template-modal";
import { saveJobScreeningQuestionTemplate } from "@/app/(home)/template-management/job-screening-question-templates/save-job-screening-question-template";

import {
  getJobProfileByIdClient,
  getJobProfilesClient,
} from "@/lib/api/job-and-applications/job-profiles";
import { getJobScreeningQuestionTemplatesClient } from "@/lib/api/template-management/job-screening-question-templates";
import { PATHS } from "@/lib/constants";
import { JOB_SCREENING_QUESTIONS_FETCH_LIMIT } from "@/lib/constants/jobs-and-applications";
import { ApiJobProfile } from "@/lib/schemas/jobs-and-applications/job-profile";
import {
  jobScreeningQuestionTemplateDefaultValue,
  JobScreeningQuestionTemplateFormValues,
} from "@/lib/schemas/template-management/job-screening-question-template";
import {
  ApiJobScreeningQuestionTemplateGroupDetail,
  jobScreeningQuestionTemplateGroupDefaultValue,
  JobScreeningQuestionTemplateGroupFormValues,
  jobScreeningQuestionTemplateGroupSchema,
} from "@/lib/schemas/template-management/job-screening-question-template-group";
import { SelectOption } from "@/lib/types";
import { toJobScreeningQuestionTemplateGroupFormValues } from "@/lib/utils/template-management";
import { useApiSelect } from "@/hooks/use-api-select";

interface JobScreeningQuestionTemplateGroupFormProps {
  defaultValues?: ApiJobScreeningQuestionTemplateGroupDetail;
}

export function JobScreeningQuestionTemplateGroupForm({
  defaultValues,
}: JobScreeningQuestionTemplateGroupFormProps) {
  const isEdit = defaultValues !== undefined;
  const operation = isEdit ? "Update" : "Create";
  const router = useRouter();
  const [isQuestionModalOpen, setIsQuestionModalOpen] = useState(false);

  const {
    handleSubmit,
    control,
    setValue,
    getValues,
    formState: { isSubmitting },
  } = useForm<JobScreeningQuestionTemplateGroupFormValues>({
    resolver: zodResolver(jobScreeningQuestionTemplateGroupSchema),
    defaultValues: isEdit
      ? toJobScreeningQuestionTemplateGroupFormValues(defaultValues)
      : jobScreeningQuestionTemplateGroupDefaultValue,
  });

  const { data: jobProfileByIdResponse } = useQuery({
    queryKey: [
      "screening-question-template-group-job-profile-by-id",
      defaultValues?.jobProfileId,
    ],
    queryFn: () => getJobProfileByIdClient(defaultValues!.jobProfileId),
    enabled: isEdit,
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

  const {
    data: questionOptions = [],
    isLoading: areQuestionsLoading,
    refetch: refetchQuestions,
  } = useQuery({
    queryKey: ["screening-question-template-group-questions"],
    queryFn: async (): Promise<SelectOption[]> => {
      const response = await getJobScreeningQuestionTemplatesClient({
        limit: JOB_SCREENING_QUESTIONS_FETCH_LIMIT,
      });

      return (response.data ?? []).map((template) => ({
        label: template.question,
        value: template.jobScreeningQuestionTemplateId,
      }));
    },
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
    const result = await saveJobScreeningQuestionTemplate(values);
    if (!result.success || !result.jobScreeningQuestionTemplateId) {
      toast.error(result.message);
      return;
    }
    await refetchQuestions();
    setValue("jobScreeningQuestionTemplateIds", [
      ...getValues("jobScreeningQuestionTemplateIds"),
      result.jobScreeningQuestionTemplateId,
    ]);
    setIsQuestionModalOpen(false);
  };

  return (
    <div className="space-y-4">
      <div>
        <PageHeading>{operation} Screening Question Group</PageHeading>
        <div className="text-muted-foreground">
          {isEdit
            ? "Update this group of screening questions."
            : "Group screening question templates for a job profile."}
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} autoComplete="off">
        <Card className="w-7/10 mx-auto">
          <CardContent className="space-y-6">
            <FieldSet className="grid grid-cols-12 gap-4">
              <Controller
                name="jobProfileId"
                control={control}
                render={({ field, fieldState }) => (
                  <SelectWithLabel
                    label="Job Profile"
                    placeholder="Select a job profile"
                    emptyText="No Job Profiles Found"
                    isLoading={areJobProfilesLoading}
                    containerClassName="col-span-12 md:col-span-6 lg:col-span-6"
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
                    containerClassName="col-span-12 md:col-span-6 lg:col-span-6"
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
                name="jobScreeningQuestionTemplateIds"
                control={control}
                render={({ field, fieldState }) => (
                  <MultiSelectWithLabel
                    label="Questions"
                    containerClassName="col-span-12 md:col-span-12 lg:col-span-12"
                    placeholder="Select questions"
                    emptyText="No screening question templates found"
                    isLoading={areQuestionsLoading}
                    comboboxProps={{
                      items: questionOptions,
                      value: questionOptions.filter((option) =>
                        field.value.includes(String(option.value)),
                      ),
                      onValueChange: (options) =>
                        field.onChange(
                          options.map(({ value }) => String(value)),
                        ),
                    }}
                    error={fieldState.error?.message}
                    addNewLabel="Add question"
                    onAddNew={() => setIsQuestionModalOpen(true)}
                  />
                )}
              />
              <Controller
                name="description"
                control={control}
                render={({ field, fieldState }) => (
                  <TextareaWithLabel
                    label="Description"
                    className="col-span-12 md:col-span-12 lg:col-span-12"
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
            </FieldSet>
            <div className="flex justify-end gap-2">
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
          </CardContent>
        </Card>
      </form>

      {isQuestionModalOpen && (
        <JobScreeningQuestionTemplateModal
          isOpen
          isEdit={false}
          defaultValues={jobScreeningQuestionTemplateDefaultValue}
          onClose={() => setIsQuestionModalOpen(false)}
          onSave={onQuestionSave}
        />
      )}
    </div>
  );
}
