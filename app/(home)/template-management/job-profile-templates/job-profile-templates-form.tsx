"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

import { HtmlEditorWithLabel, SelectWithLabel } from "@/components/common";
import InputWithLabel from "@/components/common/input-with-label";
import { PageHeading } from "@/components/common/page-heading";
import { SwitchInput } from "@/components/common/switch-input";
import { TextareaWithLabel } from "@/components/common/textarea-with-label";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { FieldSet } from "@/components/ui/field";

import { getJobProfilesClient } from "@/lib/api/job-and-applications/job-profiles";
import {
  createJobProfileTemplate,
  updateJobProfileTemplate,
} from "@/lib/api/template-management/job-profile-templates";
import { PATHS } from "@/lib/constants";
import { JOB_PLACEHOLDER_FIELDS } from "@/lib/constants/template-management";
import { ApiJobProfile } from "@/lib/schemas/jobs-and-applications/job-profile";
import {
  ApiJobProfileTemplate,
  jobProfileTemplateDefaultValue,
  JobProfileTemplateFormValues,
  jobProfileTemplateSchema,
} from "@/lib/schemas/template-management/job-profile-template";
import { getApiMessage } from "@/lib/utils";
import { useApiSelect } from "@/hooks/use-api-select";

interface JobProfileTemplateFormProps {
  defaultValues?: ApiJobProfileTemplate;
}

export function JobProfileTemplateForm({
  defaultValues,
}: JobProfileTemplateFormProps) {
  const isEdit = defaultValues !== undefined;
  const operation = isEdit ? "Update" : "Create";
  const router = useRouter();

  const {
    handleSubmit,
    reset,
    control,
    formState: { isSubmitting },
  } = useForm<JobProfileTemplateFormValues>({
    resolver: zodResolver(jobProfileTemplateSchema),
    defaultValues: jobProfileTemplateDefaultValue,
    mode: "onSubmit",
    reValidateMode: "onSubmit",
  });

  const {
    selectOptions: jobProfileOptions,
    selectedOption: selectedJobProfileOption,
    isLoading: areJobProfilesLoading,
    isFetching: isFetchingJobProfiles,
    setSearch: setJobProfileSearch,
    onScroll: onJobProfileListScroll,
    onValueChange: onJobProfileValueChange,
  } = useApiSelect<ApiJobProfile>({
    queryKey: ["template-management-job-profiles-dropdown"],
    fetchFunction: getJobProfilesClient,
    objectToSelectOption: (obj) => ({
      label: obj.name,
      value: obj.jobProfileId,
    }),
    // The template already carries its profile, so the select can show it
    // before (or without) the profile appearing in the paginated list.
    defaultOption: defaultValues?.profile
      ? {
          label: defaultValues.profile.name,
          value: defaultValues.profile.jobProfileId,
        }
      : null,
  });

  const { mutateAsync: createJobProfileTemplateMutation } = useMutation({
    mutationFn: createJobProfileTemplate,
  });

  const { mutateAsync: updateJobProfileTemplateMutation } = useMutation({
    mutationFn: updateJobProfileTemplate,
  });

  const onSubmit = async (payload: JobProfileTemplateFormValues) => {
    const response = isEdit
      ? await updateJobProfileTemplateMutation({
          jobProfileTemplateId: defaultValues.jobProfileTemplateId,
          jobProfileTemplate: payload,
        })
      : await createJobProfileTemplateMutation(payload);

    if (!response.success) {
      toast.error(getApiMessage(response));
      return;
    }
    toast.success(getApiMessage(response));
    router.push(PATHS.TEMPLATE_MANAGEMENT.JOB_PROFILE_TEMPLATES);
  };

  useEffect(() => {
    if (isEdit) {
      reset(defaultValues);
    }
  }, [defaultValues, isEdit, reset]);

  return (
    <div className="space-y-4">
      <div>
        <PageHeading>{operation} Job Profile Template</PageHeading>
        <div className="text-muted-foreground">
          {operation} {!isEdit ? "a new" : ""} job profile template here.
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        <Card>
          <CardContent className="space-y-6">
            <FieldSet>
              <Controller
                name="name"
                control={control}
                render={({ field, fieldState }) => (
                  <InputWithLabel
                    label="Name"
                    inputProps={{
                      ...field,
                      autoComplete: "off",
                      placeholder: "e.g. Basic Template",
                      disabled: isSubmitting,
                    }}
                    error={fieldState.error?.message}
                  />
                )}
              />
              <Controller
                name="jobProfileId"
                control={control}
                render={({ field, fieldState }) => (
                  <SelectWithLabel
                    label="Job Profile"
                    placeholder="e.g. Special Education Teacher"
                    emptyText="No Job Profiles Found"
                    isLoading={areJobProfilesLoading}
                    isFetching={isFetchingJobProfiles}
                    containerClassName="md:col-span-6"
                    comboboxProps={{
                      items: jobProfileOptions,
                      filteredItems: jobProfileOptions,
                      onInputValueChange: setJobProfileSearch,
                      onValueChange: (option) =>
                        onJobProfileValueChange(field.onChange, option),
                      value: selectedJobProfileOption,
                    }}
                    comboboxListProps={{
                      onScroll: onJobProfileListScroll,
                    }}
                    comboInputProps={{
                      showClear: false,
                    }}
                    loadingText="Loading Job Profiles..."
                    error={fieldState.error?.message}
                    required
                  />
                )}
              />

              <Controller
                name="deactivated"
                control={control}
                render={({ field, fieldState }) => (
                  <SwitchInput
                    label="Status"
                    startLabel="Inactive"
                    endLabel="Active"
                    checked={!field.value}
                    onCheckedChange={(checked) => field.onChange(!checked)}
                    disabled={isSubmitting}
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
                    className="md:col-span-12 lg:col-span-12 max-w-sm"
                    required
                    textareaProps={{
                      ...field,
                      rows: 2,
                      maxLength: 255,
                      placeholder:
                        "A one-line summary employers see when choosing this template",
                      disabled: isSubmitting,
                    }}
                    error={fieldState.error?.message}
                  />
                )}
              />

              <Controller
                name="content"
                control={control}
                render={({ field, fieldState }) => (
                  <HtmlEditorWithLabel
                    label="Content"
                    required
                    className="col-span-12 md:col-span-12 lg:col-span-12"
                    editorProps={{
                      ref: field.ref,
                      value: field.value,
                      onChange: field.onChange,
                      onBlur: field.onBlur,
                      variant: "full",
                      editorClassName: "tiptap--template",
                      disabled: isSubmitting,
                      placeholder: "Write the template content...",
                      insertableFields: JOB_PLACEHOLDER_FIELDS,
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
                onClick={() =>
                  router.push(PATHS.TEMPLATE_MANAGEMENT.JOB_PROFILE_TEMPLATES)
                }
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
    </div>
  );
}
