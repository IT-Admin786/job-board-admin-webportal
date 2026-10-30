"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

import { Modal, ModalHeader } from "@/components/common";
import InputWithLabel from "@/components/common/input-with-label";
import { SelectWithLabel } from "@/components/common/select-with-label";
import { SwitchInput } from "@/components/common/switch-input";
import { Button } from "@/components/ui/button";
import { DialogFooter } from "@/components/ui/dialog";

import {
  createJobScreeningQuestionTypeOption,
  updateJobScreeningQuestionTypeOption,
} from "@/lib/api/job-and-applications/job-screening-question-type-options";
import {
  ApiJobScreeningQuestionTypeOption,
  jobScreeningQuestionTypeOptionDefaultValue,
  JobScreeningQuestionTypeOptionFormValues,
  jobScreeningQuestionTypeOptionSchema,
} from "@/lib/schemas/jobs-and-applications/job-screening-question-type-option";
import { ModalPropsWithoutChildren, SelectOption } from "@/lib/types";
import { getApiMessage } from "@/lib/utils";

type JobScreeningQuestionTypeOptionModalProps = ModalPropsWithoutChildren & {
  questionTypeOptions: SelectOption[];
  defaultQuestionTypeId?: string;
  defaultValues?: ApiJobScreeningQuestionTypeOption;
};

const JobScreeningQuestionTypeOptionModal = ({
  questionTypeOptions,
  defaultQuestionTypeId,
  defaultValues,
  ...props
}: JobScreeningQuestionTypeOptionModalProps) => {
  const router = useRouter();

  const {
    handleSubmit,
    reset,
    control,
    formState: { isSubmitting },
  } = useForm<JobScreeningQuestionTypeOptionFormValues>({
    resolver: zodResolver(jobScreeningQuestionTypeOptionSchema),
    defaultValues: jobScreeningQuestionTypeOptionDefaultValue,
  });
  const isEdit = defaultValues !== undefined;
  const operation = isEdit ? "Update" : "Add";

  const { mutateAsync: createJobScreeningQuestionTypeOptionMutation } =
    useMutation({
      mutationFn: createJobScreeningQuestionTypeOption,
    });

  const { mutateAsync: updateJobScreeningQuestionTypeOptionMutation } =
    useMutation({
      mutationFn: updateJobScreeningQuestionTypeOption,
    });

  const handleClose = () => {
    reset(jobScreeningQuestionTypeOptionDefaultValue);
    props.onClose();
  };

  const onSubmit = async (
    payload: JobScreeningQuestionTypeOptionFormValues,
  ) => {
    const response = isEdit
      ? await updateJobScreeningQuestionTypeOptionMutation({
          jobScreeningQuestionTypeOptionId:
            defaultValues.jobScreeningQuestionTypeOptionId,
          jobScreeningQuestionTypeOption: payload,
        })
      : await createJobScreeningQuestionTypeOptionMutation(payload);

    if (!response.success) {
      toast.error(getApiMessage(response));
      return;
    }
    handleClose();
    router.refresh();
    toast.success(getApiMessage(response));
  };

  useEffect(() => {
    if (!props.isOpen) {
      return;
    }

    if (isEdit) {
      reset({
        jobScreeningQuestionTypeId: defaultValues.jobScreeningQuestionTypeId,
        label: defaultValues.label,
        value: defaultValues.value,
        deactivated: Boolean(defaultValues.deactivatedAt),
      });
    } else {
      reset({
        ...jobScreeningQuestionTypeOptionDefaultValue,
        jobScreeningQuestionTypeId: defaultQuestionTypeId ?? "",
      });
    }
  }, [defaultQuestionTypeId, defaultValues, isEdit, props.isOpen, reset]);

  return (
    <Modal isOpen={props.isOpen} onClose={handleClose}>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <ModalHeader
          title={`${operation} option`}
          subtitle={`You can ${operation.toLowerCase()} an answer option for a screening question type from here`}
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
          name="jobScreeningQuestionTypeId"
          control={control}
          render={({ field, fieldState }) => (
            <SelectWithLabel
              label="Question Type"
              placeholder="Select question type"
              orientation="horizontal"
              required
              error={fieldState.error?.message}
              comboboxProps={{
                value:
                  questionTypeOptions.find(
                    (option) => option.value === field.value,
                  ) ?? null,
                onValueChange: (option) =>
                  field.onChange(option ? String(option.value) : ""),
                items: questionTypeOptions,
                disabled: isSubmitting,
              }}
            />
          )}
        />
        <Controller
          name="label"
          control={control}
          render={({ field, fieldState }) => (
            <InputWithLabel
              label="Label"
              inputProps={{
                ...field,
                autoComplete: "off",
                placeholder: "e.g. Yes",
                disabled: isSubmitting,
              }}
              required
              orientation="horizontal"
              error={fieldState.error?.message}
            />
          )}
        />
        <Controller
          name="value"
          control={control}
          render={({ field, fieldState }) => (
            <InputWithLabel
              label="Value"
              inputProps={{
                ...field,
                autoComplete: "off",
                placeholder: "e.g. yes",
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

export { JobScreeningQuestionTypeOptionModal };
