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
  createSchoolType,
  updateSchoolType,
} from "@/lib/api/district-and-school/school-types";
import {
  ApiSchoolType,
  schoolTypeDefaultValue,
  SchoolTypeFormValues,
  schoolTypeSchema,
} from "@/lib/schemas/district-and-school/school-type";
import { ModalPropsWithoutChildren } from "@/lib/types";
import { getApiMessage } from "@/lib/utils";

type SchoolTypeModalProps = ModalPropsWithoutChildren & {
  defaultValues?: ApiSchoolType;
};

const SchoolTypeModal = ({ defaultValues, ...props }: SchoolTypeModalProps) => {
  const router = useRouter();

  const {
    handleSubmit,
    reset,
    control,
    formState: { isSubmitting },
  } = useForm<SchoolTypeFormValues>({
    resolver: zodResolver(schoolTypeSchema),
    defaultValues: schoolTypeDefaultValue,
  });
  const isEdit = defaultValues !== undefined;
  const operation = isEdit ? "Update" : "Add";

  const { mutateAsync: createSchoolTypeMutation } = useMutation({
    mutationFn: createSchoolType,
  });

  const { mutateAsync: updateSchoolTypeMutation } = useMutation({
    mutationFn: updateSchoolType,
  });

  const handleClose = () => {
    reset(schoolTypeDefaultValue);
    props.onClose();
  };

  const onSubmit = async (payload: SchoolTypeFormValues) => {
    const response = isEdit
      ? await updateSchoolTypeMutation({
          schoolTypeId: defaultValues.schoolTypeId,
          schoolType: payload,
        })
      : await createSchoolTypeMutation(payload);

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
      reset(defaultValues);
    }
  }, [defaultValues, isEdit, reset]);

  return (
    <Modal isOpen={props.isOpen} onClose={handleClose}>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <ModalHeader
          title={`${operation} school type`}
          subtitle={`You can ${operation.toLowerCase()} a school type from here`}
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
                placeholder: "Enter school type name",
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
            {isSubmitting ? "Saving..." : "Save & Publish"}
          </Button>
        </DialogFooter>
      </form>
    </Modal>
  );
};

export { SchoolTypeModal };
