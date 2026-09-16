"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";

import { HtmlEditorWithLabel, SelectWithLabel } from "@/components/common";
import InputWithLabel from "@/components/common/input-with-label";
import { PageHeading } from "@/components/common/page-heading";
import { SwitchInput } from "@/components/common/switch-input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { FieldSet } from "@/components/ui/field";

import {
  getJobProfileByIdClient,
  getJobProfilesClient,
} from "@/lib/api/job-and-applications/job-profiles";
import {
  createJobProfileTemplate,
  updateJobProfileTemplate,
} from "@/lib/api/template-management/job-profile-templates";
import { PATHS } from "@/lib/constants";
import {
  JOB_PLACEHOLDER_FIELDS,
  JOB_PROFILE_TEMPLATE_TYPE_OPTIONS,
} from "@/lib/constants/template-management";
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

  const jobProfileId = useWatch({ name: "jobProfileId", control });

  const { data: jobProfileByIdResponse } = useQuery({
    queryKey: [
      "template-management-job-profile-by-id",
      defaultValues?.jobProfileId,
    ],
    queryFn: () => getJobProfileByIdClient(defaultValues!.jobProfileId),
    enabled: isEdit,
  });

  const {
    selectOptions: jobProfileOptions,
    selectedOption: selectedJobProfileOption,
    isLoading: areJobProfilesLoading,
    setSearch: setJobProfileSearch,
  } = useApiSelect<ApiJobProfile, string>({
    queryKey: ["template-management-job-profiles-dropdown"],
    fetchFunction: getJobProfilesClient,
    selectedItemValue: jobProfileId,
    objectToSelectOption: (obj) => ({
      label: obj.name,
      value: obj.jobProfileId,
    }),
    defaultItem: jobProfileByIdResponse?.data,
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
      reset({
        jobProfileId: defaultValues.jobProfileId,
        type: defaultValues.type,
        content: defaultValues.content,
        deactivated: Boolean(defaultValues.deactivatedAt),
      });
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
                name="deactivated"
                control={control}
                render={({ field, fieldState }) => (
                  <SwitchInput
                    label="Status"
                    startLabel="Inactive"
                    className="col-span-12 md:col-span-12 lg:col-span-12"
                    endLabel="Active"
                    checked={!field.value}
                    onCheckedChange={(checked) => field.onChange(!checked)}
                    disabled={isSubmitting}
                    error={fieldState.error?.message}
                  />
                )}
              />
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
                    containerClassName="md:col-span-6"
                    comboboxProps={{
                      items: jobProfileOptions,
                      filteredItems: jobProfileOptions,
                      onInputValueChange: setJobProfileSearch,
                      onValueChange: (option) => {
                        field.onChange(option?.value);
                      },
                      value: selectedJobProfileOption,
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
                name="type"
                control={control}
                render={({ field, fieldState }) => (
                  <SelectWithLabel
                    label="Type"
                    placeholder="e.g. Description"
                    emptyText="No Types Found"
                    containerClassName="md:col-span-6"
                    comboboxProps={{
                      items: JOB_PROFILE_TEMPLATE_TYPE_OPTIONS,
                      onValueChange: (option) => {
                        field.onChange(option?.value);
                      },
                      value: JOB_PROFILE_TEMPLATE_TYPE_OPTIONS.find(
                        (option) => option.value === field.value,
                      ),
                    }}
                    comboInputProps={{
                      showClear: false,
                    }}
                    error={fieldState.error?.message}
                    required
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
