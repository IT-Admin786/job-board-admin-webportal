"use client";

import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { Controller, useFormContext, useWatch } from "react-hook-form";

import { SelectWithLabel } from "@/components/common";
import InputWithLabel from "@/components/common/input-with-label";
import { FieldLegend } from "@/components/ui/field";

import { getStaffsClient } from "@/lib/api/auth/staffs";
import { getSchoolsClient } from "@/lib/api/district-and-school";
import { getJobCategoriesClient } from "@/lib/api/master-management";
import { ApiStaff } from "@/lib/schemas/auth/staff";
import { ApiSchool } from "@/lib/schemas/district-and-school/school-schema";
import { JobDetails } from "@/lib/schemas/jobs-and-applications";
import { JobCategoryData } from "@/lib/schemas/master-management";
import { SelectOption } from "@/lib/types";
import { getAddressLabel, getFullName } from "@/lib/utils";
import { useDebounce } from "@/hooks/use-debounce";

export function JobDetailsStep() {
  const {
    control,
    setValue,
    formState: { errors },
  } = useFormContext<JobDetails>();
  const [contactSearch, setContactSearch] = useState<string>("");
  const [jobCategorySearch, setJobCategorySearch] = useState<string>("");
  const [schoolSearch, setSchoolSearch] = useState<string>("");

  const debouncedCategorySearch = useDebounce(jobCategorySearch);
  const debouncedContactSearch = useDebounce(contactSearch);
  const debouncedSchoolSearch = useDebounce(schoolSearch);

  const {
    data: staffs,
    isLoading: areStaffsLoading,
    refetch: refetchStaffs,
  } = useQuery<ApiStaff[]>({
    queryKey: ["jobs-staffs-dropdown"],
    queryFn: async () => {
      const response = await getStaffsClient({
        limit: "20",
        search: debouncedContactSearch,
      });
      return response?.data || [];
    },
  });

  const {
    data: jobCategories,
    isLoading: areJobCategoriesLoading,
    refetch: refetchJobCategories,
  } = useQuery<JobCategoryData>({
    queryKey: ["jobs-categories-dropdown"],
    queryFn: async () => {
      const response = await getJobCategoriesClient({
        limit: "20",
        search: debouncedCategorySearch,
      });
      return response?.data || [];
    },
  });

  const {
    data: schools,
    isLoading: areSchoolsLoading,
    refetch: refetchSchools,
  } = useQuery<ApiSchool[]>({
    queryKey: ["jobs-schools-dropdown"],
    queryFn: async () => {
      const response = await getSchoolsClient({
        limit: "20",
        search: debouncedSchoolSearch,
      });
      return response?.data || [];
    },
  });

  const jobCategoryId = useWatch({ name: "jobCategoryId", control });
  const jobCategory = jobCategories?.find(
    (category) => category.jobCategoryId === jobCategoryId,
  );
  const jobCategoryOption = jobCategory
    ? { label: jobCategory.name, value: jobCategory.jobCategoryId }
    : null;

  const schoolId = useWatch({ name: "schoolId", control });
  const school = schools?.find((category) => category.schoolId === schoolId);
  const schoolOption = school
    ? { label: school.name, value: school.schoolId }
    : null;
  const address = school?.address ?? undefined;

  const managerId = useWatch({ name: "staffManagerId", control });
  const contact = staffs?.find((contact) => contact.staffId === managerId);
  const contactOption = contact
    ? {
        label: getFullName(contact.firstName, contact.lastName),
        value: contact.staffId,
      }
    : null;

  useEffect(() => {
    refetchStaffs();
  }, [debouncedContactSearch, refetchStaffs]);

  useEffect(() => {
    refetchJobCategories();
  }, [debouncedCategorySearch, refetchJobCategories]);

  useEffect(() => {
    refetchSchools();
  }, [debouncedSchoolSearch, refetchSchools]);

  useEffect(() => {
    setValue("addressId", school?.address?.addressId ?? "", {
      shouldValidate: true,
    });
  }, [school, setValue]);

  return (
    <>
      <FieldLegend>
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
        name="jobCategoryId"
        control={control}
        render={({ field, fieldState }) => {
          const options: SelectOption[] | undefined = jobCategories?.map(
            (category) => ({
              label: category.name,
              value: category.jobCategoryId,
            }),
          );
          return (
            <SelectWithLabel
              label="Category"
              placeholder="e.g. Special Education"
              emptyText="No Categories Found"
              isLoading={areJobCategoriesLoading}
              comboboxProps={{
                autoComplete: "off",
                items: options,
                filteredItems: options,
                onInputValueChange: setJobCategorySearch,
                onValueChange: (option) => {
                  field.onChange(option?.value);
                },
                value: jobCategoryOption,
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
          const options: SelectOption[] | undefined = schools?.map(
            (school) => ({ label: school.name, value: school.schoolId }),
          );
          return (
            <SelectWithLabel
              label="School"
              placeholder="e.g. Campbell Pre-School"
              emptyText="No Schools Found"
              isLoading={areSchoolsLoading}
              comboboxProps={{
                autoComplete: "off",
                items: options,
                filteredItems: options,
                onInputValueChange: setSchoolSearch,
                onValueChange: (option) => {
                  field.onChange(option?.value);
                },
                value: schoolOption,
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
          const options: SelectOption[] | undefined = staffs?.map((staff) => ({
            label: getFullName(staff.firstName, staff.lastName),
            value: staff.staffId,
          }));
          return (
            <SelectWithLabel
              label="Staff Manager"
              placeholder="e.g. Sam Smith"
              emptyText="No Managers Found"
              isLoading={areStaffsLoading}
              comboboxProps={{
                autoComplete: "off",
                items: options,
                filteredItems: options,
                onInputValueChange: setContactSearch,
                onValueChange: (option) => {
                  field.onChange(option?.value);
                },
                value: contactOption,
              }}
              loadingText="Loading Managers..."
              error={fieldState.error?.message}
              required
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
          error={errors.addressId?.message}
        />
      )}
    </>
  );
}
