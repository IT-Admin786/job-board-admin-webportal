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

import { createRole, updateRole } from "@/lib/api/auth/roles";
import { DEFAULT_API_ERROR_MESSAGE } from "@/lib/constants";
import {
  ApiRole,
  Role,
  roleDefaultValues,
  roleSchema,
} from "@/lib/schemas/auth/role/role";
import { ModalPropsWithoutChildren } from "@/lib/types";
import { getApiMessage } from "@/lib/utils";

type RoleModalProps = ModalPropsWithoutChildren & {
  defaultValues?: ApiRole;
};

export function RoleModal({ defaultValues, ...props }: RoleModalProps) {
  const {
    handleSubmit,
    control,
    reset,
    formState: { isSubmitting },
  } = useForm<Role>({
    resolver: zodResolver(roleSchema),
    defaultValues: defaultValues ?? roleDefaultValues,
  });
  const isEdit = defaultValues !== undefined;
  const operation = isEdit ? "Update" : "Create";
  const router = useRouter();

  const { mutateAsync: createRoleMutation } = useMutation({
    mutationFn: createRole,
  });

  const { mutateAsync: updateRoleMutation } = useMutation({
    mutationFn: updateRole,
  });

  const onClose = () => {
    reset(roleDefaultValues);
    props.onClose();
  };

  const onSubmit = async (payload: Role) => {
    let success = false;
    let message = DEFAULT_API_ERROR_MESSAGE;
    const status = payload.deactivated;

    if (payload.deactivated !== undefined) {
      payload.deactivated = !status;
    }

    if (isEdit) {
      const response = await updateRoleMutation({
        roleId: defaultValues.roleId,
        role: payload,
      });
      success = response.success;
      message = getApiMessage(response);
    } else {
      const response = await createRoleMutation(payload);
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
        title={`${operation} Role`}
        subtitle={`${operation} ${!isEdit ? "new" : ""} role`}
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
              label="Role Name"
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
                placeholder: "e.g. Admin",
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
