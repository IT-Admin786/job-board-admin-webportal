"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

import { Modal, ModalHeader } from "@/components/common";
import InputWithLabel from "@/components/common/input-with-label";
import { SwitchInput } from "@/components/common/switch-input";
import { Button } from "@/components/ui/button";
import { DialogFooter } from "@/components/ui/dialog";

import {
  createScreeningQuestionCategory,
  updateScreeningQuestionCategory,
} from "@/lib/api/job-and-applications/screening-question-categories";
import {
  ApiScreeningQuestionCategory,
  screeningQuestionCategoryDefaultValue,
  ScreeningQuestionCategoryFormValues,
  screeningQuestionCategorySchema,
} from "@/lib/schemas/jobs-and-applications/screening-question-category";
import { ModalPropsWithoutChildren } from "@/lib/types";
import { getApiMessage } from "@/lib/utils";

interface ScreeningQuestionCategoryModalProps extends ModalPropsWithoutChildren {
  defaultValues?: ApiScreeningQuestionCategory;
}

export function ScreeningQuestionCategoryModal({
  defaultValues,
  ...props
}: ScreeningQuestionCategoryModalProps) {
  const router = useRouter();
  const {
    handleSubmit,
    control,
    formState: { isSubmitting },
  } = useForm<ScreeningQuestionCategoryFormValues>({
    resolver: zodResolver(screeningQuestionCategorySchema),
    defaultValues: defaultValues
      ? {
          name: defaultValues.name,
          deactivated: Boolean(defaultValues.deactivatedAt),
        }
      : screeningQuestionCategoryDefaultValue,
  });
  const isEdit = defaultValues !== undefined;
  const operation = isEdit ? "Update" : "Add";

  const { mutateAsync: saveCategory } = useMutation({
    mutationFn: (payload: ScreeningQuestionCategoryFormValues) =>
      defaultValues
        ? updateScreeningQuestionCategory({
            screeningQuestionCategoryId:
              defaultValues.screeningQuestionCategoryId,
            screeningQuestionCategory: payload,
          })
        : createScreeningQuestionCategory(payload),
  });

  const onSubmit = async (payload: ScreeningQuestionCategoryFormValues) => {
    const response = await saveCategory(payload);

    if (!response.success) {
      toast.error(getApiMessage(response));
      return;
    }
    props.onClose();
    router.refresh();
    toast.success(getApiMessage(response));
  };

  return (
    <Modal
      isOpen={props.isOpen}
      onClose={() => !isSubmitting && props.onClose()}
      isDissmissable={!isSubmitting}
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <ModalHeader
          title={`${operation} question category`}
          subtitle={`You can ${operation.toLowerCase()} a screening question category from here`}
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
        <DialogFooter>
          <Button type="submit" loading={isSubmitting}>
            Save
          </Button>
        </DialogFooter>
      </form>
    </Modal>
  );
}
