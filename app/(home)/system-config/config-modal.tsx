import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";

import { Modal, ModalHeader } from "@/components/common";
import { FormDropdownSelect } from "@/components/common/FormDropdownSelect";
import InputWithLabel from "@/components/common/input-with-label";
import { Button } from "@/components/ui/button";

import {
  configDefaultValues,
  createSystemConfigSchema,
  InputOptions,
  SystemConfigInput,
} from "@/lib/schemas/config-schema/config-schema";
import { InputWithLabelVariant } from "@/lib/types/common";
import { debugLog } from "@/lib/utils/common";

interface ConfigModalProps {
  isOpen: boolean;
  onClose: () => void;
}
const ConfigModal = ({ isOpen, onClose }: ConfigModalProps) => {
  const {
    handleSubmit,
    reset,
    control,
    formState: { isSubmitting },
  } = useForm<SystemConfigInput>({
    resolver: zodResolver(createSystemConfigSchema),
    defaultValues: configDefaultValues,
  });
  const onsubmit = (data: SystemConfigInput) => {
    debugLog.info(data);
    handleClose();
  };

  const handleClose = () => {
    reset();
    onClose();
  };
  return (
    <>
      <Modal isOpen={isOpen} onClose={handleClose}>
        <div>
          <ModalHeader
            title="Add new config"
            subtitle="Fill in the details below"
          />
          <form onSubmit={handleSubmit(onsubmit)} className="space-y-4 mt-6">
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
                  }}
                  required
                  error={fieldState.error?.message}
                  variant={InputWithLabelVariant.ROW}
                />
              )}
            />
            <Controller
              control={control}
              name="configValue"
              render={({ field, fieldState }) => (
                <InputWithLabel
                  label="Config Value"
                  inputProps={{
                    ...field,
                    placeholder: "Enter config value",
                    autoComplete: "off",
                  }}
                  required
                  error={fieldState.error?.message}
                  variant={InputWithLabelVariant.ROW}
                />
              )}
            />
            <Controller
              control={control}
              name="inputType"
              render={({ field, fieldState }) => (
                <FormDropdownSelect
                  options={InputOptions}
                  label="Input type"
                  isRequired
                  {...field}
                  errorMessage={fieldState.error?.message}
                />
              )}
            />
            <div className="flex justify-end gap-3 mt-4 md:col-span-2">
              <Button
                type="button"
                onClick={handleClose}
                variant="outline"
                disabled={isSubmitting}
                className="w-1/2 text-sm hover:opacity-90 font-medium rounded-lg text-center min-w-20 w-full md:w-auto"
              >
                Save as Draft
              </Button>
              <Button
                type="submit"
                disabled={isSubmitting}
                variant="default"
                className="w-1/2 text-sm hover:opacity-90 font-medium rounded-lg text-center min-w-20 w-full md:w-auto"
              >
                {isSubmitting ? "Saving..." : "Save & Publish"}
              </Button>
            </div>
          </form>
        </div>
      </Modal>
    </>
  );
};

export default ConfigModal;
