"use client";

import { useQuery } from "@tanstack/react-query";
import { isValid } from "date-fns";
import { useCallback } from "react";
import { Controller, useFormContext } from "react-hook-form";

import { HtmlEditorWithLabel, SelectWithLabel } from "@/components/common";
import InputWithLabel from "@/components/common/input-with-label";
import { FieldLegend } from "@/components/ui/field";

import {
  getJobBenefitTemplatesClient,
  getJobProfileTemplatesClient,
} from "@/lib/api/template-management";
import { DateFormat } from "@/lib/constants";
import { Address } from "@/lib/schemas/district-and-school";
import { ApiJob, JobDescription } from "@/lib/schemas/jobs-and-applications";
import { ApiJobBenefitTemplate } from "@/lib/schemas/template-management";
import {
  JobProfileTemplateSelectOptions,
  JobTemplateSelectOption,
} from "@/lib/types/jobs-and-applications";
import { JobProfileTemplateTypeEnum } from "@/lib/types/template-management";
import { formatMoney, getAddressLabel, safeDateFormat } from "@/lib/utils";
import { replaceFieldsInTemplate } from "@/lib/utils/template-management";
import { onlyPositiveInteger } from "@/lib/utils/validation/number-validation";
import { useApiSelect } from "@/hooks/use-api-select";

interface JobDescriptionStepProps {
  job?: ApiJob;
  selectedJobBenefitTemplate: string;
  setSelectedJobBenefitTemplate: React.Dispatch<React.SetStateAction<string>>;
  selectedJobDescriptionTemplate: string;
  setSelectedJobDescriptionTemplate: React.Dispatch<
    React.SetStateAction<string>
  >;
  selectedJobResponsibilitiesTemplate: string;
  setSelectedJobResponsibilitiesTemplate: React.Dispatch<
    React.SetStateAction<string>
  >;
  selectedJobRequirementsTemplate: string;
  setSelectedJobRequirementsTemplate: React.Dispatch<
    React.SetStateAction<string>
  >;
  selectedJobPreferredQualificationsTemplate: string;
  setSelectedJobPreferredQualificationsTemplate: React.Dispatch<
    React.SetStateAction<string>
  >;
}

export function JobDescriptionStep({
  job,
  selectedJobBenefitTemplate,
  setSelectedJobBenefitTemplate,
  selectedJobDescriptionTemplate,
  setSelectedJobDescriptionTemplate,
  selectedJobResponsibilitiesTemplate,
  setSelectedJobResponsibilitiesTemplate,
  selectedJobRequirementsTemplate,
  setSelectedJobRequirementsTemplate,
  selectedJobPreferredQualificationsTemplate,
  setSelectedJobPreferredQualificationsTemplate,
}: JobDescriptionStepProps) {
  const {
    control,
    setValue,
    formState: { errors },
  } = useFormContext<JobDescription>();

  const {
    data: jobProfileTemplateOptions,
    isLoading: areJobProfileTemplatesLoading,
  } = useQuery<JobProfileTemplateSelectOptions>({
    queryKey: ["job-profile-templates"],
    queryFn: async () => {
      const response = await getJobProfileTemplatesClient();
      const descriptionTemplates: JobTemplateSelectOption[] = [];
      const responsibilitiesTemplates: JobTemplateSelectOption[] = [];
      const requirementsTemplates: JobTemplateSelectOption[] = [];
      const preferredQualificationsTemplates: JobTemplateSelectOption[] = [];

      response.data?.forEach((template) => {
        const templateOption = {
          label: template.name,
          value: template.jobProfileTemplateId,
          content: template.content,
        };

        switch (template.type) {
          case JobProfileTemplateTypeEnum.DESCRIPTION:
            descriptionTemplates.push(templateOption);
            break;
          case JobProfileTemplateTypeEnum.RESPONSIBILITIES:
            responsibilitiesTemplates.push(templateOption);
            break;
          case JobProfileTemplateTypeEnum.REQUIREMENTS:
            requirementsTemplates.push(templateOption);
            break;
          case JobProfileTemplateTypeEnum.PREFERRED_QUALIFICATIONS:
            preferredQualificationsTemplates.push(templateOption);
            break;
        }
      });

      return {
        description: descriptionTemplates,
        responsibilities: responsibilitiesTemplates,
        requirements: requirementsTemplates,
        preferredQualifications: preferredQualificationsTemplates,
      };
    },
  });
  const {
    description: jobDescriptionTemplateOptions,
    responsibilities: jobResponsibilitiesTemplateOptions,
    requirements: jobRequirementsTemplateOptions,
    preferredQualifications: jobPreferredQualificationsTemplateOptions,
  } = jobProfileTemplateOptions ?? {};

  const selectedJobDescriptionTemplateOption =
    jobDescriptionTemplateOptions?.find(
      (option) => option.value === selectedJobDescriptionTemplate,
    ) ?? null;
  const selectedJobResponsibilitiesTemplateOption =
    jobResponsibilitiesTemplateOptions?.find(
      (option) => option.value === selectedJobResponsibilitiesTemplate,
    ) ?? null;
  const selectedJobRequirementsTemplateOption =
    jobRequirementsTemplateOptions?.find(
      (option) => option.value === selectedJobRequirementsTemplate,
    ) ?? null;
  const selectedJobPreferredQualificationsTemplateOption =
    jobPreferredQualificationsTemplateOptions?.find(
      (option) => option.value === selectedJobPreferredQualificationsTemplate,
    ) ?? null;

  const {
    selectOptions: jobBenefitTemplateOptions,
    isLoading: areJobBenefitTemplatesLoading,
    setSearch: setJobBenefitTemplateSearch,
    selectedOption: selectedJobBenefitTemplateOption,
  } = useApiSelect<ApiJobBenefitTemplate, string, JobTemplateSelectOption>({
    queryKey: ["job-benefit-templates"],
    fetchFunction: getJobBenefitTemplatesClient,
    selectedItemValue: selectedJobBenefitTemplate,
    objectToSelectOption: (item) => {
      return {
        label: item.name,
        value: item.jobBenefitTemplateId,
        content: item.content,
      };
    },
  });

  const getFormattedJobValue = useCallback(
    (key: keyof ApiJob, job: ApiJob): string => {
      const value = key in job ? job[key] : undefined;

      const hasNameProperty = (givenValue: typeof value) =>
        givenValue instanceof Object && "name" in givenValue;

      if (value) {
        switch (key) {
          case "address":
            return getAddressLabel(value as Address);
          case "school":
            return hasNameProperty(value) ? value.name : "";
          case "profile":
            return hasNameProperty(value) ? value.name : "";
          case "category":
            return hasNameProperty(value) ? value.name : "";
          case "minPay":
          case "maxPay":
            return formatMoney(value as number);
          default:
            if (typeof value === "string" || typeof value === "number")
              return value.toString();

            if (isValid(value)) {
              return safeDateFormat(value as Date, DateFormat.DATE, "") ?? "";
            }

            return "";
        }
      }
      return "";
    },
    [],
  );

  return (
    <>
      <FieldLegend className="flex items-start justify-between gap-4">
        <div>
          Job Description
          <p className="text-muted-foreground text-sm">
            Describe the responsibilities, benefits, requirements,etc.
          </p>
        </div>
      </FieldLegend>

      <Controller
        name="description"
        control={control}
        render={({ field, fieldState }) => (
          <HtmlEditorWithLabel
            label="Job Description"
            className="lg:col-span-12"
            required
            actions={
              <SelectWithLabel<JobTemplateSelectOption>
                label="Templates"
                orientation="horizontal"
                containerClassName="w-fit"
                comboboxProps={{
                  items: jobDescriptionTemplateOptions,
                  onValueChange: (option) => {
                    setSelectedJobDescriptionTemplate(String(option?.value));
                    if (option && job) {
                      setValue(
                        "description",
                        replaceFieldsInTemplate<ApiJob>({
                          html: option.content,
                          data: job,
                          getFormattedValue: getFormattedJobValue,
                        }),
                      );
                    }
                  },
                  value: selectedJobDescriptionTemplateOption,
                }}
                placeholder="e.g. Description 1"
                isLoading={areJobProfileTemplatesLoading}
                comboInputProps={{
                  showClear: false,
                  className: "w-fit",
                }}
              />
            }
            editorProps={{
              ref: field.ref,
              value: field.value,
              onChange: field.onChange,
              onBlur: field.onBlur,
              variant: "full",
              placeholder: "Describe the role, day-to-day duties, and team...",
            }}
            error={fieldState.error?.message}
          />
        )}
      />

      <Controller
        name="responsibilities"
        control={control}
        render={({ field, fieldState }) => (
          <HtmlEditorWithLabel
            label="Responsibilities"
            className="lg:col-span-12"
            actions={
              <SelectWithLabel<JobTemplateSelectOption>
                label="Templates"
                orientation="horizontal"
                containerClassName="w-fit"
                comboboxProps={{
                  items: jobResponsibilitiesTemplateOptions,
                  onValueChange: (option) => {
                    setSelectedJobResponsibilitiesTemplate(
                      String(option?.value),
                    );
                    if (option && job) {
                      setValue(
                        "responsibilities",
                        replaceFieldsInTemplate<ApiJob>({
                          html: option.content,
                          data: job,
                          getFormattedValue: getFormattedJobValue,
                        }),
                      );
                    }
                  },
                  value: selectedJobResponsibilitiesTemplateOption,
                }}
                placeholder="e.g. Responsibilities 1"
                isLoading={areJobProfileTemplatesLoading}
                comboInputProps={{
                  showClear: false,
                  className: "w-fit",
                }}
              />
            }
            editorProps={{
              ref: field.ref,
              value: field.value,
              onChange: field.onChange,
              onBlur: field.onBlur,
              variant: "full",
              placeholder: "List the key responsibilities...",
            }}
            error={fieldState.error?.message}
          />
        )}
      />

      <Controller
        name="requirements"
        control={control}
        render={({ field, fieldState }) => (
          <HtmlEditorWithLabel
            label="Requirements"
            className="lg:col-span-12"
            actions={
              <SelectWithLabel<JobTemplateSelectOption>
                label="Templates"
                orientation="horizontal"
                containerClassName="w-fit"
                comboboxProps={{
                  items: jobRequirementsTemplateOptions,
                  onValueChange: (option) => {
                    setSelectedJobRequirementsTemplate(String(option?.value));
                    if (option && job) {
                      setValue(
                        "requirements",
                        replaceFieldsInTemplate<ApiJob>({
                          html: option.content,
                          data: job,
                          getFormattedValue: getFormattedJobValue,
                        }),
                      );
                    }
                  },
                  value: selectedJobRequirementsTemplateOption,
                }}
                placeholder="e.g. Requirements 1"
                isLoading={areJobProfileTemplatesLoading}
                comboInputProps={{
                  showClear: false,
                  className: "w-fit",
                }}
              />
            }
            editorProps={{
              ref: field.ref,
              value: field.value,
              onChange: field.onChange,
              variant: "full",
              onBlur: field.onBlur,
              placeholder: "List the requirements for this role...",
            }}
            error={fieldState.error?.message}
          />
        )}
      />

      <Controller
        name="benefits"
        control={control}
        render={({ field, fieldState }) => (
          <HtmlEditorWithLabel
            label="Benefits"
            className="lg:col-span-12"
            actions={
              <SelectWithLabel<JobTemplateSelectOption>
                label="Templates"
                orientation="horizontal"
                containerClassName="w-fit"
                comboboxProps={{
                  filteredItems: jobBenefitTemplateOptions,
                  onInputValueChange: setJobBenefitTemplateSearch,
                  onValueChange: (option) => {
                    setSelectedJobBenefitTemplate(String(option?.value));
                    if (option && job) {
                      setValue(
                        "benefits",
                        replaceFieldsInTemplate<ApiJob>({
                          html: option.content,
                          data: job,
                          getFormattedValue: getFormattedJobValue,
                        }),
                      );
                    }
                  },
                  value: selectedJobBenefitTemplateOption,
                }}
                placeholder="e.g. Benefits 1"
                isLoading={areJobBenefitTemplatesLoading}
                comboInputProps={{
                  showClear: false,
                  className: "w-fit",
                }}
              />
            }
            editorProps={{
              ref: field.ref,
              value: field.value,
              onChange: field.onChange,
              onBlur: field.onBlur,
              variant: "full",
              placeholder: "List the benefits offered...",
            }}
            error={fieldState.error?.message}
          />
        )}
      />

      <Controller
        name="preferredQualifications"
        control={control}
        render={({ field, fieldState }) => (
          <HtmlEditorWithLabel
            label="Preferred Qualifications"
            className="lg:col-span-12"
            actions={
              <SelectWithLabel<JobTemplateSelectOption>
                label="Templates"
                orientation="horizontal"
                containerClassName="w-fit"
                comboboxProps={{
                  items: jobPreferredQualificationsTemplateOptions,
                  onValueChange: (option) => {
                    setSelectedJobPreferredQualificationsTemplate(
                      String(option?.value),
                    );
                    if (option && job) {
                      setValue(
                        "preferredQualifications",
                        replaceFieldsInTemplate<ApiJob>({
                          html: option.content,
                          data: job,
                          getFormattedValue: getFormattedJobValue,
                        }),
                      );
                    }
                  },
                  value: selectedJobPreferredQualificationsTemplateOption,
                }}
                placeholder="e.g. Preferred Qualifications 1"
                isLoading={areJobProfileTemplatesLoading}
                comboInputProps={{
                  showClear: false,
                  className: "w-fit",
                }}
              />
            }
            editorProps={{
              ref: field.ref,
              value: field.value,
              onChange: field.onChange,
              variant: "full",
              onBlur: field.onBlur,
              placeholder: "List any preferred qualifications...",
            }}
            error={fieldState.error?.message}
          />
        )}
      />

      <Controller
        name="workSchedule"
        control={control}
        render={({ field, fieldState }) => (
          <HtmlEditorWithLabel
            label="Work Schedule"
            className="lg:col-span-12"
            editorProps={{
              ref: field.ref,
              value: field.value,
              onChange: field.onChange,
              variant: "full",
              onBlur: field.onBlur,
              placeholder: "Work schedule for this job...",
            }}
            error={fieldState.error?.message}
          />
        )}
      />

      <Controller
        name="expectedHours"
        control={control}
        render={({ field }) => (
          <InputWithLabel
            label="Expected Hours"
            containerClassName="lg:col-span-6"
            inputProps={{
              ...field,
              type: "number",
              value: field.value as number | undefined | null,
              placeholder: "e.g. 40",
              autoComplete: "off",
              onKeyDown: onlyPositiveInteger,
            }}
            error={errors.expectedHours?.message}
          />
        )}
      />
    </>
  );
}
