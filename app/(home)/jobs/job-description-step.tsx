"use client";

import { useQuery } from "@tanstack/react-query";
import { isValid } from "date-fns";
import { useCallback } from "react";
import { Controller, useFormContext } from "react-hook-form";

import { HtmlEditorWithLabel, SelectWithLabel } from "@/components/common";
import { FieldLegend } from "@/components/ui/field";

import {
  getJobBenefitTemplatesClient,
  getJobProfileTemplatesClient,
} from "@/lib/api/template-management";
import { DateFormat } from "@/lib/constants";
import { ApiJob, JobDescription } from "@/lib/schemas/jobs-and-applications";
import { JobTemplateSelectOption } from "@/lib/types/jobs-and-applications";
import {
  formatMoney,
  getAddressLabel,
  safeDateFormat,
  stripHtml,
} from "@/lib/utils";
import { replaceFieldsInTemplate } from "@/lib/utils/template-management";

const BENEFITS_SECTION = "Benefits";

interface JobDescriptionStepProps {
  job?: ApiJob;
  selectedJobTemplate: string;
  setSelectedJobTemplate: React.Dispatch<React.SetStateAction<string>>;
}

export function JobDescriptionStep({
  job,
  selectedJobTemplate,
  setSelectedJobTemplate,
}: JobDescriptionStepProps) {
  const { control, getValues, setValue } = useFormContext<JobDescription>();

  const { data: jobTemplateOptions = [], isLoading: areJobTemplatesLoading } =
    useQuery<JobTemplateSelectOption[]>({
      queryKey: ["job-description-templates"],
      queryFn: async () => {
        const [profileTemplates, benefitTemplates] = await Promise.all([
          getJobProfileTemplatesClient(),
          getJobBenefitTemplatesClient(),
        ]);

        const profileOptions = (profileTemplates.data ?? []).map(
          (template) => ({
            label: template.name,
            value: template.jobProfileTemplateId,
            content: template.content,
          }),
        );

        const benefitOptions = (benefitTemplates.data ?? []).map(
          (template) => ({
            label: `${BENEFITS_SECTION}: ${template.name}`,
            value: template.jobBenefitTemplateId,
            content: template.content,
            heading: BENEFITS_SECTION,
          }),
        );

        return [...profileOptions, ...benefitOptions];
      },
    });

  const selectedJobTemplateOption =
    jobTemplateOptions.find((option) => option.value === selectedJobTemplate) ??
    null;

  const getFormattedJobValue = useCallback(
    (key: keyof ApiJob, job: ApiJob): string => {
      const value = key in job ? job[key] : undefined;

      if (value) {
        switch (key) {
          case "address":
            return job?.address ? getAddressLabel(job.address) : "";
          case "school":
            return job?.school?.name ?? "";
          case "profile":
            return job?.profile?.name ?? "";
          case "category":
            return job?.category?.name ?? "";
          case "minPay":
          case "maxPay":
            return job[key] ? formatMoney(job[key]) : "";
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
            Describe the role, responsibilities, requirements, benefits and
            schedule.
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
                  items: jobTemplateOptions,
                  onValueChange: (option) => {
                    setSelectedJobTemplate(String(option?.value));
                    if (option && job) {
                      const current = getValues("description") ?? "";
                      const draft = `${option.heading ? `<h3>${option.heading}</h3>` : ""}${replaceFieldsInTemplate<ApiJob>(
                        {
                          html: option.content,
                          data: job,
                          getFormattedValue: getFormattedJobValue,
                        },
                      )}`;

                      setValue(
                        "description",
                        stripHtml(current) ? `${current}${draft}` : draft,
                      );
                    }
                  },
                  value: selectedJobTemplateOption,
                }}
                placeholder="e.g. Teacher"
                isLoading={areJobTemplatesLoading}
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
              placeholder:
                "Describe the role, responsibilities, requirements, benefits and schedule...",
            }}
            error={fieldState.error?.message}
          />
        )}
      />
    </>
  );
}
