"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";

import { Modal, ModalHeader, SelectWithLabel } from "@/components/common";
import InputWithLabel from "@/components/common/input-with-label";
import { Button } from "@/components/ui/button";
import { DialogFooter } from "@/components/ui/dialog";
import { ConfigValueInput } from "@/app/(home)/system-config/config-value-input";

import {
  createSystemConfig,
  updateSystemConfig,
} from "@/lib/api/system-config/system-config-client";
import { INPUT_OPTIONS, InputType } from "@/lib/constants";
import {
  Config,
  configDefaultValues,
  configFieldsSchema,
  SystemConfigInput,
} from "@/lib/schemas/config-schema/config-schema";
import { ModalPropsWithoutChildren } from "@/lib/types";
import { getApiMessage } from "@/lib/utils";

type ConfigModalProps = ModalPropsWithoutChildren & {
  defaultValues?: Config;
};

const ConfigModal = ({ defaultValues, ...props }: ConfigModalProps) => {
  const isEdit = defaultValues !== undefined;
  const operation = isEdit ? "Update" : "Add";
  const router = useRouter();

  const {
    handleSubmit,
    reset,
    control,
    setValue,
    clearErrors,
    formState: { isSubmitting },
  } = useForm<SystemConfigInput>({
    resolver: zodResolver(configFieldsSchema),
    defaultValues: configDefaultValues,
  });

  const selectedInputType = useWatch({
    control,
    name: "inputType",
  });

  const { mutateAsync: createSystemConfigMutation } = useMutation({
    mutationFn: createSystemConfig,
  });

  const { mutateAsync: updateSystemConfigMutation } = useMutation({
    mutationFn: updateSystemConfig,
  });

  const handleClose = () => {
    reset(configDefaultValues);
    props.onClose();
  };

  const onSubmit = async (payload: SystemConfigInput) => {
    const response =
      isEdit && defaultValues
        ? await updateSystemConfigMutation({
            systemConfigId: defaultValues.systemConfigId,
            config: payload,
          })
        : await createSystemConfigMutation(payload);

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
      reset({
        configKey: defaultValues.configKey,
        configValue: defaultValues.configValue,
        inputType: defaultValues.inputType,
        isSystemDefined: defaultValues.isSystemDefined,
      });
    }
  }, [defaultValues, isEdit, reset]);

  return (
    <Modal {...props} onClose={handleClose} isDissmissable={!isSubmitting}>
      <ModalHeader
        title={`${operation} System Config`}
        subtitle="Fill in the details below"
      />
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Controller
          control={control}
          name="configKey"
          render={({ field, fieldState }) => (
            <InputWithLabel
              label="Config Key"
              inputProps={{
                ...field,
                placeholder: "Enter config key",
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
          control={control}
          name="inputType"
          render={({ field, fieldState }) => (
            <SelectWithLabel
              orientation="horizontal"
              label="Input type"
              required
              placeholder="Select input type"
              error={fieldState.error?.message}
              comboboxProps={{
                value:
                  INPUT_OPTIONS.find((opt) => opt.value === field.value) ??
                  null,
                items: INPUT_OPTIONS,
                onValueChange: (option) => {
                  field.onChange(option?.value ?? InputType.TEXT);
                  setValue("configValue", "");
                  clearErrors("configValue");
                },
              }}
            />
          )}
        />
        <Controller
          control={control}
          name="configValue"
          render={({ field, fieldState }) => (
            <ConfigValueInput
              inputType={selectedInputType}
              field={field}
              error={fieldState.error?.message}
              disabled={isSubmitting}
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

export { ConfigModal };
