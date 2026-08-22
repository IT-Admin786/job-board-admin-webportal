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

import {
  createLanguage,
  updateLanguage,
} from "@/lib/api/master-management/languages";
import {
  Language,
  languageDefaultValues,
  LanguageFormValues,
  languageSchema,
} from "@/lib/schemas/master-management/language/language-schema";
import { ModalPropsWithoutChildren } from "@/lib/types";
import { getApiMessage } from "@/lib/utils";

type LanguageModalProps = ModalPropsWithoutChildren & {
  defaultValues?: Language;
};

const LanguageModal = ({ defaultValues, ...props }: LanguageModalProps) => {
  const isEdit = defaultValues !== undefined;
  const operation = isEdit ? "Update" : "Add";
  const router = useRouter();

  const {
    reset,
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<LanguageFormValues>({
    resolver: zodResolver(languageSchema),
    defaultValues: languageDefaultValues,
  });

  const { mutateAsync: createLanguageMutation } = useMutation({
    mutationFn: createLanguage,
  });

  const { mutateAsync: updateLanguageMutation } = useMutation({
    mutationFn: updateLanguage,
  });

  const handleClose = () => {
    reset(languageDefaultValues);
    props.onClose();
  };

  const onSubmit = async (payload: LanguageFormValues) => {
    const response =
      isEdit && defaultValues
        ? await updateLanguageMutation({
            languageId: defaultValues.languageId,
            language: payload,
          })
        : await createLanguageMutation(payload);

    if (!response.success) {
      toast.error(getApiMessage(response));
      return;
    }
    handleClose();
    router.refresh();
    toast.success(getApiMessage(response));
  };

  useEffect(() => {
    if (isEdit && defaultValues) {
      reset({ name: defaultValues.name });
    }
  }, [defaultValues, isEdit, reset]);

  return (
    <Modal {...props} onClose={handleClose} isDissmissable={!isSubmitting}>
      <ModalHeader
        title={`${operation} Language`}
        subtitle="Manage supported languages"
      />
      <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
        <Controller
          name="name"
          control={control}
          render={({ field, fieldState }) => (
            <InputWithLabel
              inputProps={{
                ...field,
                placeholder: "Enter Language Name",
                autoComplete: "off",
                disabled: isSubmitting,
              }}
              label="Language Name"
              required
              error={fieldState.error?.message}
            />
          )}
        />
        <DialogFooter>
          <Button type="submit" variant="default" loading={isSubmitting}>
            {isSubmitting ? "Saving..." : "Save & Publish"}
          </Button>
        </DialogFooter>
      </form>
    </Modal>
  );
};

export { LanguageModal };
