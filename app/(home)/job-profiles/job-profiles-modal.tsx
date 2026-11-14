"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

import { Modal, ModalHeader, SelectWithLabel } from "@/components/common";
import InputWithLabel from "@/components/common/input-with-label";
import { SwitchInput } from "@/components/common/switch-input";
import { Button } from "@/components/ui/button";
import { DialogFooter } from "@/components/ui/dialog";

import {
  createJobProfile,
  updateJobProfile,
} from "@/lib/api/job-and-applications/job-profiles";
import { getJobCategoriesClient } from "@/lib/api/master-management";
import {
  ApiJobProfile,
  jobProfileDefaultValue,
  JobProfileFormValues,
  jobProfileSchema,
} from "@/lib/schemas/jobs-and-applications/job-profile";
import { ApiJobCategory } from "@/lib/schemas/master-management";
import { ModalPropsWithoutChildren } from "@/lib/types";
import { getApiMessage } from "@/lib/utils";
import { useApiSelect } from "@/hooks/use-api-select";

type JobProfileModalProps = ModalPropsWithoutChildren & {
  defaultValues?: ApiJobProfile;
};

const JobProfileModal = ({ defaultValues, ...props }: JobProfileModalProps) => {
  const router = useRouter();

  const {
    handleSubmit,
    reset,
    control,
    formState: { isSubmitting },
  } = useForm<JobProfileFormValues>({
    resolver: zodResolver(jobProfileSchema),
    defaultValues: jobProfileDefaultValue,
  });
  const isEdit = defaultValues !== undefined;
  const operation = isEdit ? "Update" : "Add";

  const {
    selectOptions: jobCategoryOptions,
    selectedOption: selectedJobCategoryOption,
    isLoading: areJobCategoriesLoading,
    isFetching: isFetchingJobCategories,
    setSearch: setJobCategorySearch,
    onScroll: onJobCategoryListScroll,
    onValueChange: onJobCategoryValueChange,
  } = useApiSelect<ApiJobCategory>({
    queryKey: ["job-profile-categories-dropdown"],
    fetchFunction: getJobCategoriesClient,
    objectToSelectOption: (obj) => ({
      label: obj.name,
      value: obj.jobCategoryId,
    }),
    defaultOption: defaultValues?.category
      ? {
          label: defaultValues.category.name,
          value: defaultValues.category.jobCategoryId,
        }
      : null,
  });

  const { mutateAsync: createJobProfileMutation } = useMutation({
    mutationFn: createJobProfile,
  });

  const { mutateAsync: updateJobProfileMutation } = useMutation({
    mutationFn: updateJobProfile,
  });

  const handleClose = () => {
    reset(jobProfileDefaultValue);
    props.onClose();
  };

  const onSubmit = async (payload: JobProfileFormValues) => {
    const response = isEdit
      ? await updateJobProfileMutation({
          jobProfileId: defaultValues.jobProfileId,
          jobProfile: payload,
        })
      : await createJobProfileMutation(payload);

    if (!response.success) {
      toast.error(getApiMessage(response));
      return;
    }
    handleClose();
    router.refresh();
    toast.success(getApiMessage(response));
  };

  useEffect(() => {
    if (isEdit) {
      reset({
        name: defaultValues.name,
        jobCategoryId: defaultValues.jobCategoryId,
        deactivated: Boolean(defaultValues.deactivatedAt),
      });
    }
  }, [defaultValues, isEdit, reset]);

  return (
    <Modal isOpen={props.isOpen} onClose={handleClose}>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <ModalHeader
          title={`${operation} job profile`}
          subtitle={`You can ${operation.toLowerCase()} job profile from here`}
        />
        <Controller
          name="deactivated"
          control={control}
          render={({ field, fieldState }) => (
            <SwitchInput
              label="Status"
              orientation="horizontal"
              startLabel={field.value ? "Inactive" : "Active"}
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
                placeholder: "Enter job profile name",
                disabled: isSubmitting,
              }}
              required
              orientation="horizontal"
              error={fieldState.error?.message}
            />
          )}
        />
        <Controller
          name="jobCategoryId"
          control={control}
          render={({ field, fieldState }) => (
            <SelectWithLabel
              label="Category"
              placeholder="e.g. Special Education"
              emptyText="No Categories Found"
              loadingText="Loading Categories..."
              isLoading={areJobCategoriesLoading}
              isFetching={isFetchingJobCategories}
              comboboxProps={{
                items: jobCategoryOptions,
                filteredItems: jobCategoryOptions,
                onInputValueChange: setJobCategorySearch,
                value: selectedJobCategoryOption,
                onValueChange: (value) =>
                  onJobCategoryValueChange(field.onChange, value),
                disabled: isSubmitting,
              }}
              comboboxListProps={{
                onScroll: onJobCategoryListScroll,
                className: "max-h-40",
              }}
              comboInputProps={{ showClear: false }}
              orientation="horizontal"
              error={fieldState.error?.message}
              required
            />
          )}
        />
        <DialogFooter>
          <Button type="submit" variant="default" loading={isSubmitting}>
            Save
          </Button>
        </DialogFooter>
      </form>
    </Modal>
  );
};

export { JobProfileModal };
