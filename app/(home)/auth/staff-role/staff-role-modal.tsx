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
import { TextareaWithLabel } from "@/components/common/textarea-with-label";
import { Button } from "@/components/ui/button";
import { DialogFooter } from "@/components/ui/dialog";

import { createStaffRole, updateStaffRole } from "@/lib/api/auth/staff-roles";
import { DEFAULT_API_ERROR_MESSAGE } from "@/lib/constants";
import {
  ApiStaffRole,
  StaffRole,
  staffRoleDefaultValues,
  staffRoleSchema,
} from "@/lib/schemas/auth/staff-role/staff-role";
import { ModalPropsWithoutChildren } from "@/lib/types";
import { getApiMessage } from "@/lib/utils";

type StaffRoleModalProps = ModalPropsWithoutChildren & {
  defaultValues?: ApiStaffRole;
};

export function StaffRoleModal({
  defaultValues,
  ...props
}: StaffRoleModalProps) {
  const {
    handleSubmit,
    control,
    reset,
    formState: { isSubmitting },
  } = useForm<StaffRole>({
    resolver: zodResolver(staffRoleSchema),
    defaultValues: defaultValues ?? staffRoleDefaultValues,
  });
  const isEdit = defaultValues !== undefined;
  const operation = isEdit ? "Update" : "Create";
  const router = useRouter();

  const { mutateAsync: createStaffRoleMutation } = useMutation({
    mutationFn: createStaffRole,
  });

  const { mutateAsync: updateStaffRoleMutation } = useMutation({
    mutationFn: updateStaffRole,
  });

  const onClose = () => {
    reset(staffRoleDefaultValues);
    props.onClose();
  };

  const onSubmit = async (payload: StaffRole) => {
    let success = false;
    let message = DEFAULT_API_ERROR_MESSAGE;
    const status = payload.deactivated;

    if (payload.deactivated !== undefined) {
      payload.deactivated = !status;
    }

    if (isEdit) {
      const response = await updateStaffRoleMutation({
        staffRoleId: defaultValues.staffRoleId,
        staffRole: payload,
      });
      success = response.success;
      message = getApiMessage(response);
    } else {
      const response = await createStaffRoleMutation(payload);
      success = response.success;
      message = getApiMessage(response);
    }

    if (success) {
      toast.success(message);
      onClose();
      router.refresh();
    } else {
      toast.error(message);
    }
  };

  useEffect(() => {
    if (isEdit) {
      reset({
        ...defaultValues,
        deactivated: !Boolean(defaultValues.deactivatedAt),
      });
    }
  }, [defaultValues, isEdit, reset]);

  return (
    <Modal {...props} onClose={onClose}>
      <ModalHeader
        title={`${operation} Staff Role`}
        subtitle={`${operation} ${!isEdit ? "new" : ""} staff role`}
      />

      <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
        <Controller
          name="deactivated"
          control={control}
          render={({ field, fieldState }) => (
            <SwitchInput
              orientation="horizontal"
              disabled={isSubmitting}
              label="Status"
              startLabel="Inactive"
              endLabel="Active"
              error={fieldState.error?.message}
              checked={field.value}
              onCheckedChange={field.onChange}
            />
          )}
        />

        <Controller
          name="name"
          control={control}
          render={({ field, fieldState }) => (
            <InputWithLabel
              label="Staff Role Name"
              inputProps={{
                ...field,
                placeholder: "e.g. Admin",
                autoComplete: "off",
                disabled: isSubmitting,
              }}
              required
              error={fieldState.error?.message}
              orientation="horizontal"
            />
          )}
        />

        <Controller
          name="priority"
          control={control}
          render={({ field, fieldState }) => (
            <InputWithLabel
              label="Priority"
              inputProps={{
                ...field,
                value: field.value as string,
                placeholder: "e.g. 1",
                autoComplete: "off",
                disabled: isSubmitting,
              }}
              error={fieldState.error?.message}
              orientation={"horizontal"}
            />
          )}
        />

        <Controller
          name="description"
          control={control}
          render={({ field, fieldState }) => (
            <TextareaWithLabel
              label="Description"
              textareaProps={{
                ...field,
                placeholder: "e.g. Full access",
                autoComplete: "off",
                disabled: isSubmitting,
              }}
              error={fieldState.error?.message}
            />
          )}
        />

        <DialogFooter>
          <Button type="submit" loading={isSubmitting}>
            {operation}
          </Button>
        </DialogFooter>
      </form>
    </Modal>
  );
}
