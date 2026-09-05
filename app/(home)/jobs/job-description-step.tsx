"use client";

import { Controller, useFormContext } from "react-hook-form";

import { HtmlEditorWithLabel } from "@/components/common";
import InputWithLabel from "@/components/common/input-with-label";
import { FieldLegend } from "@/components/ui/field";

import { JobDescription } from "@/lib/schemas/jobs-and-applications";
import { onlyPositiveInteger } from "@/lib/utils/validation/number-validation";

export function JobDescriptionStep() {
  const {
    control,
    formState: { errors },
  } = useFormContext<JobDescription>();

  return (
    <>
      <FieldLegend>
        Job Description
        <p className="text-muted-foreground text-sm">
          Describe the responsibilities, benefits, requirements,etc.
        </p>
      </FieldLegend>

      <Controller
        name="description"
        control={control}
        render={({ field, fieldState }) => (
          <HtmlEditorWithLabel
            label="Job Description"
            className="lg:col-span-12"
            required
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
            editorProps={{
              ref: field.ref,
              value: field.value,
              onChange: field.onChange,
              onBlur: field.onBlur,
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
            editorProps={{
              ref: field.ref,
              value: field.value,
              onChange: field.onChange,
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
            editorProps={{
              ref: field.ref,
              value: field.value,
              onChange: field.onChange,
              onBlur: field.onBlur,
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
            editorProps={{
              ref: field.ref,
              value: field.value,
              onChange: field.onChange,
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
              value: (field.value as number | null | undefined) ?? "",
              type: "number",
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
