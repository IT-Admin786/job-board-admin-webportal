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
import { TextareaWithLabel } from "@/components/common/textarea-with-label";
import { Button } from "@/components/ui/button";
import { DialogFooter } from "@/components/ui/dialog";

import {
  createJobScreeningQuestionType,
  updateJobScreeningQuestionType,
} from "@/lib/api/job-and-applications/job-screening-question-types";
import { JOB_SCREENING_QUESTION_INPUT_TYPE_OPTIONS } from "@/lib/constants/jobs-and-applications";
import {
  ApiJobScreeningQuestionType,
  jobScreeningQuestionTypeDefaultValue,
  JobScreeningQuestionTypeFormValues,
  jobScreeningQuestionTypeSchema,
} from "@/lib/schemas/jobs-and-applications/job-screening-question-type";
import { ModalPropsWithoutChildren } from "@/lib/types";
import { JobScreeningQuestionInputTypeEnum } from "@/lib/types/jobs-and-applications";
import { getApiMessage } from "@/lib/utils";

type JobScreeningQuestionTypeModalProps = ModalPropsWithoutChildren & {
  defaultValues?: ApiJobScreeningQuestionType;
};

const JobScreeningQuestionTypeModal = ({
  defaultValues,
  ...props
}: JobScreeningQuestionTypeModalProps) => {
  const router = useRouter();

  const {
    handleSubmit,
    reset,
    control,
    formState: { isSubmitting },
  } = useForm<JobScreeningQuestionTypeFormValues>({
    resolver: zodResolver(jobScreeningQuestionTypeSchema),
    defaultValues: jobScreeningQuestionTypeDefaultValue,
  });
  const isEdit = defaultValues !== undefined;
  const operation = isEdit ? "Update" : "Add";

  const { mutateAsync: createJobScreeningQuestionTypeMutation } = useMutation({
    mutationFn: createJobScreeningQuestionType,
  });

  const { mutateAsync: updateJobScreeningQuestionTypeMutation } = useMutation({
    mutationFn: updateJobScreeningQuestionType,
  });

  const handleClose = () => {
    reset(jobScreeningQuestionTypeDefaultValue);
    props.onClose();
  };

  const onSubmit = async (payload: JobScreeningQuestionTypeFormValues) => {
    const response = isEdit
      ? await updateJobScreeningQuestionTypeMutation({
          jobScreeningQuestionTypeId: defaultValues.jobScreeningQuestionTypeId,
          jobScreeningQuestionType: payload,
        })
      : await createJobScreeningQuestionTypeMutation(payload);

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
        questionTemplate: defaultValues.questionTemplate,
        inputType: defaultValues.inputType,
        deactivated: Boolean(defaultValues.deactivatedAt),
      });
    }
  }, [defaultValues, isEdit, reset]);

  return (
    <Modal isOpen={props.isOpen} onClose={handleClose}>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <ModalHeader
          title={`${operation} screening question type`}
          subtitle={`You can ${operation.toLowerCase()} a screening question type from here`}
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
                placeholder: "e.g. Experience",
                disabled: isSubmitting,
              }}
              required
              orientation="horizontal"
              error={fieldState.error?.message}
            />
          )}
        />
        <Controller
          name="inputType"
          control={control}
          render={({ field, fieldState }) => (
            <SelectWithLabel
              label="Input Type"
              placeholder="Select input type"
              orientation="horizontal"
              required
              error={fieldState.error?.message}
              comboboxProps={{
                value:
                  JOB_SCREENING_QUESTION_INPUT_TYPE_OPTIONS.find(
                    (option) => option.value === field.value,
                  ) ?? null,
                onValueChange: (option) =>
                  field.onChange(
                    option?.value as JobScreeningQuestionInputTypeEnum,
                  ),
                items: JOB_SCREENING_QUESTION_INPUT_TYPE_OPTIONS,
                disabled: isSubmitting,
              }}
            />
          )}
        />
        <Controller
          name="questionTemplate"
          control={control}
          render={({ field, fieldState }) => (
            <TextareaWithLabel
              label="Question Template"
              textareaProps={{
                ...field,
                autoComplete: "off",
                placeholder: "e.g. How many years of experience do you have?",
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

export { JobScreeningQuestionTypeModal };
