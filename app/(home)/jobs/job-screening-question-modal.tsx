"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";

import { Modal, ModalHeader, SelectWithLabel } from "@/components/common";
import InputWithLabel from "@/components/common/input-with-label";
import { SwitchInput } from "@/components/common/switch-input";
import { TextareaWithLabel } from "@/components/common/textarea-with-label";
import { Button } from "@/components/ui/button";
import { DialogFooter } from "@/components/ui/dialog";

import {
  JOB_SCREENING_CUSTOM_RESPONSE_TYPE_OPTIONS,
  JOB_SCREENING_QUESTION_LABELS,
  JOB_SCREENING_QUESTION_MAX_LENGTH,
} from "@/lib/constants/jobs-and-applications";
import {
  JobScreeningQuestion,
  jobScreeningQuestionSchema,
} from "@/lib/schemas/jobs-and-applications";
import { ModalPropsWithoutChildren } from "@/lib/types";
import {
  JobScreeningQuestionTypeEnum,
  JobScreeningResponseTypeEnum,
  JobScreeningYesNoAnswerEnum,
} from "@/lib/types/jobs-and-applications";
import { getJobScreeningAnswerOptions } from "@/lib/utils/jobs-and-applications";
import { onlyPositiveInteger } from "@/lib/utils/validation/number-validation";

type JobScreeningQuestionModalProps = ModalPropsWithoutChildren & {
  defaultValues: JobScreeningQuestion;
  isEdit: boolean;
  onSave: (question: JobScreeningQuestion) => void;
};

export function JobScreeningQuestionModal({
  defaultValues,
  isEdit,
  onSave,
  ...props
}: JobScreeningQuestionModalProps) {
  const { handleSubmit, control, reset, setValue } =
    useForm<JobScreeningQuestion>({
      resolver: zodResolver(jobScreeningQuestionSchema),
      defaultValues,
    });
  const [type, responseType, question, options] = useWatch({
    control,
    name: ["type", "responseType", "question", "options"],
  });
  const answerOptions = getJobScreeningAnswerOptions(responseType, options);
  const operation = isEdit ? "Update" : "Add";
  const isCustom = type === JobScreeningQuestionTypeEnum.CUSTOM;

  const onSubmit = (payload: JobScreeningQuestion) => {
    onSave(payload);
    props.onClose();
  };

  useEffect(() => {
    if (props.isOpen) {
      reset(defaultValues);
    }
  }, [defaultValues, props.isOpen, reset]);

  return (
    <Modal {...props}>
      <ModalHeader
        title={`${operation} ${JOB_SCREENING_QUESTION_LABELS[type]}`}
        subtitle={
          isCustom ? "Write a question for applicants to answer" : question
        }
      />

      <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
        {isCustom && (
          <>
            <Controller
              name="question"
              control={control}
              render={({ field, fieldState }) => (
                <TextareaWithLabel
                  label={`Question (${field.value.length}/${JOB_SCREENING_QUESTION_MAX_LENGTH})`}
                  textareaProps={{
                    ...field,
                    placeholder: "Enter your question here...",
                    maxLength: JOB_SCREENING_QUESTION_MAX_LENGTH,
                    autoComplete: "off",
                  }}
                  required
                  error={fieldState.error?.message}
                />
              )}
            />

            <Controller
              name="responseType"
              control={control}
              render={({ field, fieldState }) => {
                const option = JOB_SCREENING_CUSTOM_RESPONSE_TYPE_OPTIONS.find(
                  (option) => option.value === field.value,
                );
                return (
                  <SelectWithLabel
                    label="Response Type"
                    placeholder="Select response type"
                    emptyText="No Response Types Found"
                    comboboxProps={{
                      autoComplete: "off",
                      items: JOB_SCREENING_CUSTOM_RESPONSE_TYPE_OPTIONS,
                      onValueChange: (option) => {
                        if (!option) return;
                        field.onChange(option.value);
                        setValue(
                          "idealAnswer",
                          option.value === JobScreeningResponseTypeEnum.YES_NO
                            ? JobScreeningYesNoAnswerEnum.YES
                            : "",
                        );
                      },
                      value: option || null,
                    }}
                    orientation="horizontal"
                    error={fieldState.error?.message}
                  />
                );
              }}
            />
          </>
        )}

        {type === JobScreeningQuestionTypeEnum.WORK_AUTHORIZATION && (
          <Controller
            name="country"
            control={control}
            render={({ field, fieldState }) => (
              <InputWithLabel
                label="Country"
                inputProps={{
                  ...field,
                  placeholder: "e.g. United States",
                  autoComplete: "off",
                }}
                required
                orientation="horizontal"
                error={fieldState.error?.message}
              />
            )}
          />
        )}

        {responseType === JobScreeningResponseTypeEnum.NUMERIC ? (
          <Controller
            name="idealAnswer"
            control={control}
            render={({ field, fieldState }) => (
              <InputWithLabel
                label="Ideal Answer"
                inputProps={{
                  ...field,
                  type: "number",
                  placeholder: "Minimum value",
                  autoComplete: "off",
                  onKeyDown: onlyPositiveInteger,
                }}
                orientation="horizontal"
                error={fieldState.error?.message}
              />
            )}
          />
        ) : (
          <Controller
            name="idealAnswer"
            control={control}
            render={({ field, fieldState }) => {
              const option = answerOptions.find(
                (option) => option.value === field.value,
              );
              return (
                <SelectWithLabel
                  label="Ideal Answer"
                  placeholder="Select ideal answer"
                  emptyText="No Answers Found"
                  comboboxProps={{
                    autoComplete: "off",
                    items: answerOptions,
                    onValueChange: (option) => {
                      field.onChange(option ? String(option.value) : null);
                    },
                    value: option || null,
                  }}
                  orientation="horizontal"
                  error={fieldState.error?.message}
                />
              );
            }}
          />
        )}

        <Controller
          name="isEssential"
          control={control}
          render={({ field, fieldState }) => (
            <SwitchInput
              orientation="horizontal"
              label="Essential"
              checked={field.value}
              onCheckedChange={field.onChange}
              error={fieldState.error?.message}
            />
          )}
        />

        <DialogFooter>
          <Button type="submit">{operation}</Button>
        </DialogFooter>
      </form>
    </Modal>
  );
}
