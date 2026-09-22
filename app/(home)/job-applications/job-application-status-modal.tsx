"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

import { Modal, ModalHeader, SelectWithLabel } from "@/components/common";
import { TextareaWithLabel } from "@/components/common/textarea-with-label";
import { Button } from "@/components/ui/button";
import { DialogFooter } from "@/components/ui/dialog";

import { updateJobApplicationStatus } from "@/lib/api/job-and-applications/job-applications";
import { JOB_APPLICATION_STATUS_OPTIONS } from "@/lib/constants/jobs-and-applications";
import {
  ApiJobApplication,
  JobApplicationStatusUpdate,
  jobApplicationStatusUpdateDefaultValues,
  jobApplicationStatusUpdateSchema,
} from "@/lib/schemas/jobs-and-applications";
import { ModalPropsWithoutChildren } from "@/lib/types";
import { getApiMessage } from "@/lib/utils";

type JobApplicationStatusModalProps = ModalPropsWithoutChildren & {
  jobApplication?: ApiJobApplication;
};

export function JobApplicationStatusModal({
  jobApplication,
  ...props
}: JobApplicationStatusModalProps) {
  const router = useRouter();

  const {
    handleSubmit,
    reset,
    control,
    formState: { isSubmitting },
  } = useForm<JobApplicationStatusUpdate>({
    resolver: zodResolver(jobApplicationStatusUpdateSchema),
    defaultValues: jobApplicationStatusUpdateDefaultValues,
  });

  const { mutateAsync: updateJobApplicationStatusMutation } = useMutation({
    mutationFn: updateJobApplicationStatus,
  });

  const handleClose = () => {
    reset(jobApplicationStatusUpdateDefaultValues);
    props.onClose();
  };

  const onSubmit = async (payload: JobApplicationStatusUpdate) => {
    if (!jobApplication) {
      return;
    }

    const response = await updateJobApplicationStatusMutation({
      jobApplicationId: jobApplication.jobApplicationId,
      jobApplication: payload,
    });

    if (!response.success) {
      toast.error(getApiMessage(response));
      return;
    }
    handleClose();
    router.refresh();
    toast.success(getApiMessage(response));
  };

  useEffect(() => {
    if (jobApplication) {
      reset({
        status: jobApplication.status,
        remark: jobApplication.remark ?? "",
      });
    }
  }, [jobApplication, reset]);

  return (
    <Modal isOpen={props.isOpen} onClose={handleClose}>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <ModalHeader
          title="Update job application status"
          subtitle="Update the status and add an optional remark for this application"
        />

        <Controller
          name="status"
          control={control}
          render={({ field, fieldState }) => {
            const option = JOB_APPLICATION_STATUS_OPTIONS.find(
              (option) => option.value === field.value,
            );
            return (
              <SelectWithLabel
                label="Status"
                orientation="horizontal"
                placeholder="Select status"
                emptyText="No Statuses Found"
                comboboxProps={{
                  autoComplete: "off",
                  items: JOB_APPLICATION_STATUS_OPTIONS,
                  onValueChange: (option) => {
                    field.onChange(option?.value);
                  },
                  value: option || null,
                }}
                comboInputProps={{ showClear: false }}
                required
                error={fieldState.error?.message}
              />
            );
          }}
        />

        <Controller
          name="remark"
          control={control}
          render={({ field, fieldState }) => (
            <TextareaWithLabel
              label="Remark"
              orientation="horizontal"
              textareaProps={{
                ...field,
                placeholder: "Add a remark",
                disabled: isSubmitting,
              }}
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
}
