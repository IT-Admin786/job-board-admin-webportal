"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

import { Modal, ModalHeader } from "@/components/common";
import InputWithLabel from "@/components/common/input-with-label";
import { Button } from "@/components/ui/button";
import { DialogFooter } from "@/components/ui/dialog";

import { createTag, updateTag } from "@/lib/api/blog-management/tags";
import {
  Tag,
  tagDefaultValues,
  TagFormValues,
  tagSchema,
} from "@/lib/schemas/blogs";
import { ModalPropsWithoutChildren } from "@/lib/types";
import { getApiMessage } from "@/lib/utils";

interface TagModalProps extends ModalPropsWithoutChildren {
  defaultValues?: Tag;
  defaultName?: string;
  onCreated?: (tag: Tag) => void;
}

export function TagModal({
  defaultValues,
  defaultName,
  onCreated,
  ...props
}: TagModalProps) {
  const isEdit = defaultValues !== undefined;
  const operation = isEdit ? "Update" : "Add";
  const router = useRouter();

  const {
    reset,
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<TagFormValues>({
    resolver: zodResolver(tagSchema),
    defaultValues: tagDefaultValues,
  });

  const { mutateAsync: createTagMutation } = useMutation({
    mutationFn: createTag,
  });

  const { mutateAsync: updateTagMutation } = useMutation({
    mutationFn: (payload: TagFormValues) =>
      updateTag(defaultValues?.tagId ?? "", payload),
  });

  const handleClose = () => {
    reset(tagDefaultValues);
    props.onClose();
  };

  const onSubmit = async (payload: TagFormValues) => {
    const response = isEdit
      ? await updateTagMutation(payload)
      : await createTagMutation(payload);

    if (!response.success) {
      toast.error(getApiMessage(response));
      return;
    }
    if (!isEdit && response.data) {
      onCreated?.(response.data);
    }
    handleClose();
    router.refresh();
    toast.success(getApiMessage(response));
  };

  useEffect(() => {
    if (isEdit) {
      reset({ name: defaultValues.name });
      return;
    }
    if (props.isOpen && defaultName) {
      reset({ name: defaultName });
    }
  }, [defaultValues, defaultName, isEdit, props.isOpen, reset]);

  return (
    <Modal {...props} onClose={handleClose} isDissmissable={!isSubmitting}>
      <ModalHeader title={`${operation} Tag`} subtitle="Manage blog tags" />
      <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
        <Controller
          name="name"
          control={control}
          render={({ field, fieldState }) => (
            <InputWithLabel
              inputProps={{
                ...field,
                placeholder: "Enter tag name",
                autoComplete: "off",
                disabled: isSubmitting,
              }}
              label="Name"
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
}
