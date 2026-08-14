"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { Controller, useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";

import { Modal, ModalHeader, SelectWithLabel } from "@/components/common";
import InputWithLabel from "@/components/common/input-with-label";
import { Button } from "@/components/ui/button";
import { DialogFooter } from "@/components/ui/dialog";
import { ConfigValueInput } from "@/app/(home)/system-config/config-value-input";

import { CreateSystemConfig } from "@/lib/api/system-config/system-config-client";
import { INPUT_OPTIONS, InputType } from "@/lib/constants";
import {
  configDefaultValues,
  configFieldsSchema,
  SystemConfigInput,
} from "@/lib/schemas/config-schema/config-schema";
import { debugLog } from "@/lib/utils/common";

interface ConfigModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ConfigModal = ({ isOpen, onClose }: ConfigModalProps) => {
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
    mutationFn: CreateSystemConfig,
  });

  const onsubmit = async (data: SystemConfigInput) => {
    const response = await createSystemConfigMutation(data);
    debugLog.info(response);
    if (!response.success) {
      toast.error(response.message || "Failed to create System Config");
      return;
    }
    handleClose();
    router.refresh();
    toast.success(response.message || "System Config saved successfully");
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} isDissmissable={!isSubmitting}>
      <ModalHeader
        title="Add new config"
        subtitle="Fill in the details below"
      />
      <form onSubmit={handleSubmit(onsubmit)} className="space-y-4">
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

export default ConfigModal;
