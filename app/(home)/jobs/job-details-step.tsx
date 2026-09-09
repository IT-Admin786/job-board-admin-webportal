"use client";

import { useState } from "react";
import { Controller, useFormContext, useWatch } from "react-hook-form";

import { SelectWithLabel } from "@/components/common";
import { DatePicker } from "@/components/common/date-picker";
import InputWithLabel from "@/components/common/input-with-label";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldLabel,
  FieldLegend,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";

import { getStaffsClient } from "@/lib/api/auth/staffs";
import { getSchoolsClient } from "@/lib/api/district-and-school";
import { getJobCategoriesClient } from "@/lib/api/master-management";
import { DateFormat } from "@/lib/constants";
import { ApiStaff } from "@/lib/schemas/auth/staff";
import { Address } from "@/lib/schemas/district-and-school";
import { ApiSchool } from "@/lib/schemas/district-and-school/school";
import { ApiJob, JobDetails } from "@/lib/schemas/jobs-and-applications";
import { ApiJobCategory } from "@/lib/schemas/master-management";
import { SelectOption } from "@/lib/types";
import { JobStatusEnum } from "@/lib/types/jobs-and-applications";
import {
  capitalize,
  getAddressLabel,
  getFullName,
  safeDateFormat,
  safeDateParse,
  slugify,
} from "@/lib/utils";
import { useApiSelect } from "@/hooks/use-api-select";

type JobDetailsStepProps = {
  job?: ApiJob;
  isEdit?: boolean;
};

const JOB_STATUS_OPTIONS: SelectOption[] = Object.values(JobStatusEnum).map(
  (key) => ({ label: capitalize(key), value: key }),
);

export function JobDetailsStep({ job, isEdit }: JobDetailsStepProps) {
  const {
    control,
    setValue,
    formState: { errors },
  } = useFormContext<JobDetails>();

  const [address, setAddress] = useState<Address | undefined | null>(
    job?.address,
  );

  const schoolId = useWatch({ name: "schoolId", control });

  const {
    selectOptions: schoolOptions,
    selectedOption: selectedSchoolOption,
    data: schools,
    isLoading: areSchoolsLoading,
    setSearch: setSchoolSearch,
  } = useApiSelect<ApiSchool, string>({
    queryKey: ["jobs-school-dropdown", job?.jobId],
    fetchFunction: getSchoolsClient,
    selectedItemValue: schoolId,
    objectToSelectOption: (obj) => ({ label: obj.name, value: obj.schoolId }),
    defaultItem: job?.school,
  });

  const jobCategoryId = useWatch({ name: "jobCategoryId", control });

  const {
    selectOptions: jobCategoryOptions,
    selectedOption: selectedJobCategoryOption,
    isLoading: areJobCategoriesLoading,
    setSearch: setJobCategorySearch,
  } = useApiSelect<ApiJobCategory, string>({
    queryKey: ["jobs-categories-dropdown", job?.jobId],
    fetchFunction: getJobCategoriesClient,
    selectedItemValue: jobCategoryId,
    objectToSelectOption: (obj) => ({
      label: obj.name,
      value: obj.jobCategoryId,
    }),
    defaultItem: job?.category,
  });

  const managerId = useWatch({ name: "staffManagerId", control });

  const {
    selectOptions: staffOptions,
    selectedOption: selectedStaffOption,
    isLoading: areStaffsLoading,
    setSearch: setStaffSearch,
  } = useApiSelect<ApiStaff, string | null | undefined>({
    queryKey: ["jobs-staffs-dropdown", job?.jobId],
    fetchFunction: getStaffsClient,
    selectedItemValue: managerId,
    objectToSelectOption: (obj) => ({
      label: getFullName(obj.firstName, obj.lastName),
      value: obj.staffId,
    }),
    defaultItem: job?.staffManager,
  });

  const jobTitle = useWatch({ name: "title", control });

  function setSlugFromTitle() {
    if (jobTitle.length > 0) {
      setValue("slug", slugify(jobTitle) ?? "", {
        shouldValidate: true,
      });
    }
  }

  return (
    <>
      <FieldLegend className="w-full">
        Job Details
        <p className="text-muted-foreground text-sm">
          Start with the basic details
        </p>
      </FieldLegend>

      <Controller
        name="title"
        control={control}
        render={({ field, fieldState }) => (
          <InputWithLabel
            label="Job Title"
            containerClassName="lg:col-span-12"
            inputProps={{
              ...field,
              placeholder: "e.g. Special Education Teacher",
              autoComplete: "off",
            }}
            error={fieldState.error?.message}
            required
          />
        )}
      />

      <Controller
        name="slug"
        control={control}
        render={({ field, fieldState }) => (
          <Field className="md:col-span-12 lg:col-span-12">
            <div className="flex items-center justify-between w-full gap-2">
              <FieldLabel required className="whitespace-nowrap">
                Slug
              </FieldLabel>
              <Button
                size="xs"
                className="max-w-max"
                variant="outline"
                onClick={setSlugFromTitle}
              >
                Copy from title
              </Button>
            </div>
            <div>
              <Input
                className="border-input bg-transparent p-4 focus-visible:ring-2 focus-visible:ring-ring focus-visible:border-primary w-full"
                error={fieldState.error?.message}
                errorClassName="mt-1"
                placeholder="e.g. special-Education-teacher"
                aria-invalid={Boolean(fieldState.error?.message)}
                {...field}
              />
            </div>
          </Field>
        )}
      />

      <Controller
        name="jobCategoryId"
        control={control}
        render={({ field, fieldState }) => {
          return (
            <SelectWithLabel
              label="Category"
              placeholder="e.g. Special Education"
              emptyText="No Categories Found"
              isLoading={areJobCategoriesLoading}
              comboboxProps={{
                autoComplete: "off",
                items: jobCategoryOptions,
                filteredItems: jobCategoryOptions,
                onInputValueChange: setJobCategorySearch,
                onValueChange: (option) => {
                  field.onChange(option?.value);
                },
                value: selectedJobCategoryOption,
              }}
              comboInputProps={{
                showClear: false,
              }}
              loadingText="Loading Managers..."
              error={fieldState.error?.message}
              required
            />
          );
        }}
      />

      <Controller
        name="schoolId"
        control={control}
        render={({ field, fieldState }) => {
          return (
            <SelectWithLabel
              label="School"
              placeholder="e.g. Campbell Pre-School"
              emptyText="No Schools Found"
              isLoading={areSchoolsLoading}
              comboboxProps={{
                autoComplete: "off",
                items: schoolOptions,
                filteredItems: schoolOptions,
                onInputValueChange: setSchoolSearch,
                onValueChange: (option) => {
                  field.onChange(option?.value);

                  const schoolId = option?.value;
                  const school = schools?.find(
                    (school) => school.schoolId === schoolId,
                  );

                  setAddress(school?.address);
                  setValue("addressId", school?.address?.addressId ?? "", {
                    shouldValidate: true,
                  });
                },
                value: selectedSchoolOption,
              }}
              comboInputProps={{
                showClear: false,
              }}
              loadingText="Loading Schools..."
              error={fieldState.error?.message}
              required
            />
          );
        }}
      />

      <Controller
        name="staffManagerId"
        control={control}
        render={({ field, fieldState }) => {
          return (
            <SelectWithLabel
              label="Staff Manager"
              placeholder="e.g. Sam Smith"
              emptyText="No Managers Found"
              isLoading={areStaffsLoading}
              comboboxProps={{
                autoComplete: "off",
                items: staffOptions,
                filteredItems: staffOptions,
                onInputValueChange: setStaffSearch,
                onValueChange: (option) => {
                  field.onChange(option?.value);
                },
                value: selectedStaffOption,
              }}
              comboInputProps={{
                showClear: false,
              }}
              loadingText="Loading Managers..."
              error={fieldState.error?.message}
              required={!isEdit}
            />
          );
        }}
      />

      {address && (
        <InputWithLabel
          required
          label="Job Location (read only)"
          containerClassName="lg:col-span-12"
          inputProps={{
            value: getAddressLabel(address),
            readOnly: true,
          }}
        />
      )}
      {Object.values(errors).length === 1 && errors.addressId?.message && (
        <FieldError className="col-span-12">
          {errors.addressId?.message}
        </FieldError>
      )}
      <Controller
        control={control}
        name="status"
        render={({ field, fieldState }) => {
          return (
            <SelectWithLabel
              label="Status"
              placeholder="e.g. Open"
              emptyText="No Status Found"
              comboboxProps={{
                autoComplete: "off",
                items: JOB_STATUS_OPTIONS,
                onValueChange: (option) => {
                  field.onChange(option?.value);
                },
                value: JOB_STATUS_OPTIONS.find(
                  (option) => option.value === field.value,
                ),
              }}
              comboInputProps={{
                showClear: false,
              }}
              loadingText="Loading Statuses..."
              error={fieldState.error?.message}
              required
            />
          );
        }}
      />

      <Controller
        control={control}
        name="expiresAt"
        render={({ field, fieldState }) => (
          <DatePicker
            label="Expiration Date"
            placeholder="e.g. 2023-01-01"
            selected={
              safeDateParse(String(field.value), DateFormat.DATE_IN_Y_M_D) ??
              job?.expiresAt ??
              undefined
            }
            onSelect={(date) =>
              field.onChange(
                safeDateFormat(date, DateFormat.DATE_IN_Y_M_D, null),
              )
            }
            error={fieldState.error?.message}
            required
          />
        )}
      />
    </>
  );
}
