"use client";

import { useRef } from "react";
import { Control, useController } from "react-hook-form";

import { InsertFieldMenu } from "@/components/common/html-editor/insert-field-menu";
import InputWithLabel from "@/components/common/input-with-label";

import { EmailTemplateFormValues } from "@/lib/schemas/template-management/email-template";
import {
  InsertableFieldCreator,
  InsertableFieldLabels,
  InsertFieldHandler,
} from "@/lib/types/common-components";

interface EmailTemplateSubjectFieldProps {
  control: Control<EmailTemplateFormValues>;
  insertableFields: InsertableFieldLabels;
  creator: InsertableFieldCreator;
  disabled?: boolean;
}

export function EmailTemplateSubjectField({
  control,
  insertableFields,
  creator,
  disabled,
}: EmailTemplateSubjectFieldProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const { field, fieldState } = useController({ control, name: "subject" });

  const insertVariable: InsertFieldHandler = (variableName) => {
    const input = inputRef.current;
    const currentValue = input?.value ?? field.value;
    const placeholder = `{{${variableName}}}`;
    const cursorStart = input?.selectionStart ?? currentValue.length;
    const cursorEnd = input?.selectionEnd ?? currentValue.length;
    const nextCursor = cursorStart + placeholder.length;

    field.onChange(
      `${currentValue.slice(0, cursorStart)}${placeholder}${currentValue.slice(cursorEnd)}`,
    );

    requestAnimationFrame(() => {
      input?.focus();
      input?.setSelectionRange(nextCursor, nextCursor);
    });
  };

  return (
    <div className="relative col-span-12 space-y-2">
      <InputWithLabel
        label="Subject"
        required
        inputProps={{
          ...field,
          ref: (element: HTMLInputElement | null) => {
            field.ref(element);
            inputRef.current = element;
          },
          autoComplete: "off",
          placeholder: "e.g. Welcome to the Job Board",
          disabled,
        }}
        error={fieldState.error?.message}
      />
      {!disabled && (
        <div className="absolute top-0 right-0 -mt-1.5">
          <InsertFieldMenu
            onInsert={insertVariable}
            insertableFields={insertableFields}
            creator={creator}
          />
        </div>
      )}
    </div>
  );
}
