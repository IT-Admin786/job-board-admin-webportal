"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

import { Modal, ModalHeader } from "@/components/common";
import InputWithLabel from "@/components/common/input-with-label";
import { SwitchInput } from "@/components/common/switch-input";
import { Button } from "@/components/ui/button";
import { DialogFooter } from "@/components/ui/dialog";

import {
  createJobCategory,
  updateJobCategory,
} from "@/lib/api/master-management/job-categories";
import {
  ApiJobCategory,
  jobCategoryDefaultValue,
  JobCategoryFormValues,
  jobCategorySchema,
} from "@/lib/schemas/master-management/job-category/job-category-schema";
import { ModalPropsWithoutChildren } from "@/lib/types";
import { getApiMessage } from "@/lib/utils";

type JobCategoryModalProps = ModalPropsWithoutChildren & {
  defaultValues?: ApiJobCategory;
  onCreated?: (jobCategory: ApiJobCategory) => void;
};

const JobCategoryModal = ({
  defaultValues,
  onCreated,
  ...props
}: JobCategoryModalProps) => {
  const router = useRouter();

  const {
    handleSubmit,
    reset,
    control,
    formState: { isSubmitting },
  } = useForm<JobCategoryFormValues>({
    resolver: zodResolver(jobCategorySchema),
    defaultValues: jobCategoryDefaultValue,
  });
  const isEdit = defaultValues !== undefined;
  const operation = isEdit ? "Update" : "Add";

  const { mutateAsync: createJobCategoryMutation } = useMutation({
    mutationFn: createJobCategory,
  });

  const { mutateAsync: updateJobCategoryMutation } = useMutation({
    mutationFn: updateJobCategory,
  });

  const handleClose = () => {
    reset(jobCategoryDefaultValue);
    props.onClose();
  };

  const onSubmit = async (payload: JobCategoryFormValues) => {
    if (isEdit) {
      const response = await updateJobCategoryMutation({
        jobCategoryId: defaultValues.jobCategoryId,
        jobCategory: payload,
      });

      if (!response.success) {
        toast.error(getApiMessage(response));
        return;
      }
      handleClose();
      router.refresh();
      toast.success(getApiMessage(response));
      return;
    }

    const response = await createJobCategoryMutation(payload);

    if (!response.success) {
      toast.error(getApiMessage(response));
      return;
    }
    if (response.data) {
      onCreated?.(response.data);
    }
    handleClose();
    router.refresh();
    toast.success(getApiMessage(response));
  };

  useEffect(() => {
    if (isEdit) {
      reset({
        name: defaultValues.name,
        deactivated: Boolean(defaultValues.deactivatedAt),
      });
    }
  }, [defaultValues, isEdit, reset]);

  return (
    <Modal isOpen={props.isOpen} onClose={handleClose}>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <ModalHeader
          title={`${operation} job category`}
          subtitle={`You can ${operation} job category from here`}
        />{" "}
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
                placeholder: "Enter job category name",
                disabled: isSubmitting,
              }}
              required
              orientation="horizontal"
              error={fieldState.error?.message}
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

export { JobCategoryModal };
