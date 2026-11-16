"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";

import {
  Modal,
  ModalHeader,
  MultiSelectWithLabel,
  SelectWithLabel,
} from "@/components/common";
import InputWithLabel from "@/components/common/input-with-label";
import { TextareaWithLabel } from "@/components/common/textarea-with-label";
import { Button } from "@/components/ui/button";
import { DialogFooter } from "@/components/ui/dialog";
import { JobScreeningQuestionTemplateModal } from "@/app/(home)/template-management/job-screening-question-templates/job-screening-question-template-modal";
import { saveJobScreeningQuestionTemplate } from "@/app/(home)/template-management/job-screening-question-templates/save-job-screening-question-template";

import {
  getJobProfileByIdClient,
  getJobProfilesClient,
} from "@/lib/api/job-and-applications/job-profiles";
import { getJobScreeningQuestionTemplatesClient } from "@/lib/api/template-management/job-screening-question-templates";
import { JOB_SCREENING_QUESTIONS_FETCH_LIMIT } from "@/lib/constants/jobs-and-applications";
import { ApiJobProfile } from "@/lib/schemas/jobs-and-applications/job-profile";
import { jobScreeningQuestionTemplateDefaultValue } from "@/lib/schemas/template-management/job-screening-question-template";
import {
  JobScreeningQuestionTemplateGroupFormValues,
  jobScreeningQuestionTemplateGroupSchema,
} from "@/lib/schemas/template-management/job-screening-question-template-group";
import { ModalPropsWithoutChildren, SelectOption } from "@/lib/types";
import { useApiSelect } from "@/hooks/use-api-select";

interface JobScreeningQuestionTemplateGroupModalProps extends ModalPropsWithoutChildren {
  defaultValues: JobScreeningQuestionTemplateGroupFormValues;
  isEdit: boolean;
  onSave: (group: JobScreeningQuestionTemplateGroupFormValues) => Promise<void>;
}

export function JobScreeningQuestionTemplateGroupModal({
  defaultValues,
  isEdit,
  onSave,
  ...props
}: JobScreeningQuestionTemplateGroupModalProps) {
  const {
    handleSubmit,
    control,
    setValue,
    getValues,
    formState: { isSubmitting },
  } = useForm<JobScreeningQuestionTemplateGroupFormValues>({
    resolver: zodResolver(jobScreeningQuestionTemplateGroupSchema),
    defaultValues,
  });
  const jobProfileId = useWatch({ control, name: "jobProfileId" });
  const [isQuestionModalOpen, setIsQuestionModalOpen] = useState(false);

  const { data: jobProfileByIdResponse } = useQuery({
    queryKey: [
      "screening-question-template-group-job-profile-by-id",
      defaultValues.jobProfileId,
    ],
    queryFn: () => getJobProfileByIdClient(defaultValues.jobProfileId),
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
    queryKey: ["screening-question-template-group-questions", jobProfileId],
    queryFn: async (): Promise<SelectOption[]> => {
      const response = await getJobScreeningQuestionTemplatesClient({
        jobProfileId,
        limit: JOB_SCREENING_QUESTIONS_FETCH_LIMIT,
      });

      return (response.data ?? []).map((template) => ({
        label: template.question,
        value: template.jobScreeningQuestionTemplateId,
      }));
    },
    enabled: Boolean(jobProfileId),
  });
  const QuestionSelectPlaceholder = `${jobProfileId ? "Select questions" : "Select a job profile first"}`;
  const QuestionSelectEmptyMessage = `${jobProfileId ? "No screening question templates for this job profile" : "Select a job profile first"}`;

  return (
    <Modal {...props} className="sm:max-w-lg">
      <ModalHeader
        title={`${isEdit ? "Update" : "Add"} Screening Question Group`}
        subtitle="Group screening question templates of a job profile"
      />

      <form
        className="space-y-4"
        autoComplete="off"
        onSubmit={handleSubmit(onSave)}
      >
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
                  setValue("jobScreeningQuestionTemplateIds", []);
                },
                value:
                  selectedJobProfileOption ??
                  jobProfileOptions.find(
                    (option) => option.value === field.value,
                  ) ??
                  null,
                disabled: isEdit,
              }}
              comboInputProps={{
                showClear: false,
                onChange: (event) => setJobProfileSearch(event.target.value),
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
              placeholder={QuestionSelectPlaceholder}
              emptyText={QuestionSelectEmptyMessage}
              isLoading={areQuestionsLoading}
              comboboxProps={{
                items: questionOptions,
                value: questionOptions.filter((option) =>
                  field.value.includes(String(option.value)),
                ),
                onValueChange: (options) =>
                  field.onChange(options.map(({ value }) => String(value))),
              }}
              error={fieldState.error?.message}
              addNewLabel="Add question"
              onAddNew={
                jobProfileId ? () => setIsQuestionModalOpen(true) : undefined
              }
            />
          )}
        />

        <DialogFooter>
          <Button type="submit" loading={isSubmitting}>
            {isEdit ? "Update" : "Add"}
          </Button>
        </DialogFooter>
      </form>

      {isQuestionModalOpen && (
        <JobScreeningQuestionTemplateModal
          isOpen
          isEdit={false}
          defaultValues={{
            ...jobScreeningQuestionTemplateDefaultValue,
            jobProfileId,
          }}
          onClose={() => setIsQuestionModalOpen(false)}
          onSave={async (values) => {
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
          }}
        />
      )}
    </Modal>
  );
}
