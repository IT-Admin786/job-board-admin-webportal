"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMemo } from "react";
import { Controller, useForm } from "react-hook-form";

import { Modal, ModalHeader, SelectWithLabel } from "@/components/common";
import InputWithLabel from "@/components/common/input-with-label";
import { SwitchInput } from "@/components/common/switch-input";
import { Button } from "@/components/ui/button";
import { DialogFooter } from "@/components/ui/dialog";

import { EMAIL_TEMPLATE_VARIABLE_TYPE_OPTIONS } from "@/lib/constants/email-template";
import {
  EmailTemplateVariable,
  emailTemplateVariableDefaultValue,
  emailTemplateVariableSchema,
} from "@/lib/schemas/template-management/email-template";
import { ModalPropsWithoutChildren } from "@/lib/types";

interface EmailTemplateVariableModalProps extends ModalPropsWithoutChildren {
  existingVariableNames: string[];
  onSave: (variable: EmailTemplateVariable) => void;
}

export function EmailTemplateVariableModal({
  existingVariableNames,
  onSave,
  onClose,
  ...props
}: EmailTemplateVariableModalProps) {
  const variableSchema = useMemo(
    () =>
      emailTemplateVariableSchema.refine(
        ({ name }) => !existingVariableNames.includes(name),
        { path: ["name"], message: "This variable already exists" },
      ),
    [existingVariableNames],
  );

  const { handleSubmit, control, reset } = useForm<EmailTemplateVariable>({
    resolver: zodResolver(variableSchema),
    defaultValues: emailTemplateVariableDefaultValue,
  });

  const handleClose = () => {
    reset(emailTemplateVariableDefaultValue);
    onClose();
  };

  const onSubmit = (variable: EmailTemplateVariable) => {
    onSave(variable);
    handleClose();
  };

  return (
    <Modal {...props} onClose={handleClose} className="max-w-md">
      <ModalHeader
        title="Add Variable"
        subtitle="The variable is added to the template and inserted at the cursor."
      />

      <form
        className="space-y-4"
        autoComplete="off"
        onSubmit={(event) => {
          event.stopPropagation();
          void handleSubmit(onSubmit)(event);
        }}
      >
        <Controller
          name="name"
          control={control}
          render={({ field, fieldState }) => (
            <InputWithLabel
              label="Variable Name"
              required
              inputProps={{
                ...field,
                name: "templateVariableName",
                type: "text",
                autoFocus: true,
                autoComplete: "off",
                placeholder: "e.g. firstName",
              }}
              error={fieldState.error?.message}
            />
          )}
        />

        <Controller
          name="type"
          control={control}
          render={({ field, fieldState }) => (
            <SelectWithLabel
              label="Type"
              required
              placeholder="Select a type"
              emptyText="No Types Found"
              comboboxProps={{
                items: EMAIL_TEMPLATE_VARIABLE_TYPE_OPTIONS,
                onValueChange: (option) => field.onChange(option?.value),
                value: EMAIL_TEMPLATE_VARIABLE_TYPE_OPTIONS.find(
                  (option) => option.value === field.value,
                ),
              }}
              comboInputProps={{ showClear: false }}
              error={fieldState.error?.message}
            />
          )}
        />

        <Controller
          name="isRequired"
          control={control}
          render={({ field }) => (
            <SwitchInput
              label="Required"
              startLabel="No"
              endLabel="Yes"
              checked={field.value}
              onCheckedChange={field.onChange}
            />
          )}
        />

        <DialogFooter>
          <Button type="button" variant="outline" onClick={handleClose}>
            Cancel
          </Button>
          <Button type="submit">Add Variable</Button>
        </DialogFooter>
      </form>
    </Modal>
  );
}
