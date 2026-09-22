"use client";

import { useState } from "react";
import { Controller, useFormContext, useWatch } from "react-hook-form";

import { SelectWithLabel } from "@/components/common";
import { DatePicker } from "@/components/common/date-picker";
import InputWithLabel from "@/components/common/input-with-label";
import { JobCategoryModal } from "@/components/features";
import { FieldError, FieldLegend } from "@/components/ui/field";

import { getStaffsClient } from "@/lib/api/auth/staffs";
import { getSchoolsClient } from "@/lib/api/district-and-school";
import { getJobProfilesClient } from "@/lib/api/job-and-applications/job-profiles";
import { getJobCategoriesClient } from "@/lib/api/master-management";
import { DateFormat, PATHS } from "@/lib/constants";
import { ApiStaff } from "@/lib/schemas/auth/staff";
import { Address } from "@/lib/schemas/district-and-school";
import { ApiSchool } from "@/lib/schemas/district-and-school/school";
import {
  ApiJob,
  JobDetails,
  JobDetailsOutput,
} from "@/lib/schemas/jobs-and-applications";
import { ApiJobProfile } from "@/lib/schemas/jobs-and-applications/job-profile";
import { ApiJobCategory } from "@/lib/schemas/master-management";
import { SelectOption } from "@/lib/types";
import {
  JobStatusEnum,
  SetSlugOptions,
} from "@/lib/types/jobs-and-applications";
import {
  capitalize,
  getAddressLabel,
  getFullName,
  safeDateFormat,
  slugify,
} from "@/lib/utils";
import { getIsJobPostedOnRequired } from "@/lib/utils/jobs-and-applications";
import { useApiSelect } from "@/hooks/use-api-select";

type JobDetailsStepProps = {
  job?: ApiJob;
  isEdit?: boolean;
  address: Address | undefined | null;
  setAddress: React.Dispatch<React.SetStateAction<Address | undefined | null>>;
};

const JOB_STATUS_OPTIONS: SelectOption[] = Object.values(JobStatusEnum).map(
  (key) => ({ label: capitalize(key), value: key }),
);

export function JobDetailsStep({
  job,
  isEdit,
  address,
  setAddress,
}: JobDetailsStepProps) {
  const {
    control,
    setValue,
    formState: { errors },
  } = useFormContext<JobDetails, unknown, JobDetailsOutput>();

  const {
    selectOptions: schoolOptions,
    selectedOption: selectedSchoolOption,
    data: schools,
    isLoading: areSchoolsLoading,
    setSearch: setSchoolSearch,
    onScroll: onSchoolListScroll,
    isFetching: isFetchingSchools,
    handleSelectItem: handleSchoolSelectItem,
  } = useApiSelect<ApiSchool>({
    queryKey: ["jobs-school-dropdown", job?.jobId],
    fetchFunction: getSchoolsClient,
    objectToSelectOption: (obj) => ({ label: obj.name, value: obj.schoolId }),
    defaultItem: job?.school,
  });

  const [isJobCategoryModalOpen, setIsJobCategoryModalOpen] = useState(false);

  const {
    selectOptions: jobCategoryOptions,
    selectedOption: selectedJobCategoryOption,
    isLoading: areJobCategoriesLoading,
    setSearch: setJobCategorySearch,
    onScroll: onJobCategoryListScroll,
    onValueChange: onJobCategoryValueChange,
    isFetching: isFetchingJobCategories,
    refetch: refetchJobCategories,
    handleSelectItem: handleJobCategorySelectItem,
  } = useApiSelect<ApiJobCategory>({
    queryKey: ["jobs-categories-dropdown", job?.jobId],
    fetchFunction: getJobCategoriesClient,
    objectToSelectOption: (obj) => ({
      label: obj.name,
      value: obj.jobCategoryId,
    }),
    defaultItem: job?.category,
  });

  const {
    selectOptions: jobProfileOptions,
    selectedOption: selectedJobProfileOption,
    isLoading: areJobProfilesLoading,
    setSearch: setJobProfileSearch,
    handleSelectItem: handleJobProfileSelectitem,
  } = useApiSelect<ApiJobProfile>({
    queryKey: ["jobs-profiles-dropdown", job?.jobId],
    fetchFunction: getJobProfilesClient,
    objectToSelectOption: (obj) => ({
      label: obj.name,
      value: obj.jobProfileId,
    }),
    defaultItem: job?.profile,
  });

  const {
    selectOptions: staffOptions,
    selectedOption: selectedStaffOption,
    isLoading: areStaffsLoading,
    setSearch: setStaffSearch,
    onScroll: onStaffListScroll,
    isFetching: isFetchingStaffs,
    onValueChange: onStaffValueChange,
  } = useApiSelect<ApiStaff>({
    queryKey: ["jobs-staffs-dropdown", job?.jobId],
    fetchFunction: getStaffsClient,
    objectToSelectOption: (obj) => ({
      label: getFullName(obj.firstName, obj.lastName),
      value: obj.staffId,
    }),
    defaultItem: job?.staffManager,
  });

  const jobTitle = useWatch({ name: "title", control });
  const status = useWatch({ name: "status", control });
  const postedOn = useWatch({ name: "postedOn", control }) as
    Date | null | undefined;
  const expiresAt = useWatch({ name: "expiresAt", control }) as
    Date | undefined;

  function setSlugFromInputs(options?: SetSlugOptions) {
    const title = jobTitle?.trim();
    const foundCity = options?.city ?? address?.city;
    const foundState = options?.state ?? address?.state;
    const jobProfileName =
      options?.jobProfileName ?? selectedJobProfileOption?.label;

    if (!(title || foundCity || foundState || jobProfileName)) {
      return;
    }

    const slugSource: string[] = [];
    if (jobProfileName) {
      slugSource.push(jobProfileName);
    }

    if (title) {
      slugSource.push(title);
    }

    if (foundCity) {
      slugSource.push(foundCity);
    }

    if (foundState) {
      slugSource.push(foundState);
    }

    setValue("slug", slugify(slugSource.join(" ")), {
      shouldValidate: true,
    });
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
        name="jobProfileId"
        control={control}
        render={({ field, fieldState }) => {
          return (
            <SelectWithLabel
              label="Job Profile"
              placeholder="e.g. Special Education Teacher"
              emptyText="No Job Profiles Found"
              isLoading={areJobProfilesLoading}
              comboboxProps={{
                items: jobProfileOptions,
                filteredItems: jobProfileOptions,
                onInputValueChange: setJobProfileSearch,
                onValueChange: (option) => {
                  field.onChange(option?.value);
                  handleJobProfileSelectitem(option?.value);
                  setSlugFromInputs({
                    jobProfileName: option?.label,
                  });
                },
                value: selectedJobProfileOption,
              }}
              comboInputProps={{
                showClear: true,
              }}
              loadingText="Loading Job Profiles..."
              error={fieldState.error?.message}
            />
          );
        }}
      />

      <Controller
        name="title"
        control={control}
        render={({ field, fieldState }) => (
          <InputWithLabel
            label="Job Title"
            containerClassName="lg:col-span-8"
            inputProps={{
              ...field,
              placeholder: "e.g. Special Education Teacher",
              onBlur: () => {
                field.onBlur();
                setSlugFromInputs();
              },
            }}
            error={fieldState.error?.message}
            required
          />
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
              isFetching={isFetchingJobCategories}
              comboboxProps={{
                items: jobCategoryOptions,
                filteredItems: jobCategoryOptions,
                onInputValueChange: setJobCategorySearch,
                value: selectedJobCategoryOption,
                onValueChange: (value) =>
                  onJobCategoryValueChange(field.onChange, value),
              }}
              comboboxListProps={{
                onScroll: onJobCategoryListScroll,
                className: "max-h-40",
              }}
              comboInputProps={{
                showClear: false,
              }}
              loadingText="Loading Managers..."
              error={fieldState.error?.message}
              onAddNew={() => setIsJobCategoryModalOpen(true)}
              addNewLabel="Add New Category"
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
              isFetching={isFetchingSchools}
              comboboxListProps={{
                onScroll: onSchoolListScroll,
                className: "max-h-40",
              }}
              comboboxProps={{
                items: schoolOptions,
                filteredItems: schoolOptions,
                onInputValueChange: setSchoolSearch,
                onValueChange: (option) => {
                  field.onChange(option?.value);

                  const schoolId = option?.value;
                  const school = schools?.find(
                    (school) => school.schoolId === schoolId,
                  );
                  handleSchoolSelectItem(option?.value);

                  setAddress(school?.address);
                  setSlugFromInputs({
                    city: school?.address?.city,
                    state: school?.address?.state,
                  });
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
              onAddNew={() =>
                window.open(PATHS.DISTRICT_AND_SCHOOL.SCHOOL_CREATE, "_blank")
              }
              addNewLabel="Add New School"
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
              isFetching={isFetchingStaffs}
              comboboxProps={{
                items: staffOptions,
                filteredItems: staffOptions,
                onInputValueChange: setStaffSearch,
                value: selectedStaffOption,
                onValueChange: (value) =>
                  onStaffValueChange(field.onChange, value),
              }}
              comboInputProps={{
                showClear: false,
              }}
              comboboxListProps={{
                onScroll: onStaffListScroll,
                className: "max-h-40",
              }}
              loadingText="Loading Managers..."
              error={fieldState.error?.message}
              onAddNew={() => window.open(PATHS.AUTH.STAFF_CREATE, "_blank")}
              addNewLabel="Add New Staff Manager"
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
        name="postedOn"
        render={({ field, fieldState }) => (
          <DatePicker
            label="Posted On"
            placeholder="e.g. 01/01/2026"
            maxDate={expiresAt ?? job?.expiresAt}
            selected={
              (field.value as Date | null | undefined) ??
              job?.postedOn ??
              undefined
            }
            onSelect={(date) =>
              field.onChange(
                safeDateFormat(date, DateFormat.DATE_IN_Y_M_D, null),
              )
            }
            error={fieldState.error?.message}
            required={getIsJobPostedOnRequired(status)}
          />
        )}
      />

      <Controller
        control={control}
        name="expiresAt"
        render={({ field, fieldState }) => (
          <DatePicker
            label="Expiration Date"
            placeholder="e.g. 01/01/2026"
            minDate={postedOn ?? job?.postedOn ?? undefined}
            selected={(field.value as Date | undefined) ?? job?.expiresAt}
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

      <Controller
        name="slug"
        control={control}
        render={({ field, fieldState }) => (
          <InputWithLabel
            label="Slug"
            inputProps={{
              placeholder: "e.g. special-Education-teacher",
              ...field,
            }}
            error={fieldState.error?.message}
            containerClassName="md:col-span-12 lg:col-span-12"
            required
          />
        )}
      />

      <JobCategoryModal
        isOpen={isJobCategoryModalOpen}
        onClose={() => setIsJobCategoryModalOpen(false)}
        onCreated={async (jobCategory) => {
          setValue("jobCategoryId", jobCategory.jobCategoryId, {
            shouldValidate: true,
          });
          handleJobCategorySelectItem(jobCategory.jobCategoryId);
          setIsJobCategoryModalOpen(false);
          await refetchJobCategories();
        }}
      />
    </>
  );
}
