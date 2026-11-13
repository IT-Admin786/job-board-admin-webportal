import type { ConfirmModalProps } from "@/components/common";

export enum EmailTemplateVariableTypeEnum {
  TEXT = "text",
  NUMBER = "number",
  DATE = "date",
  URL = "url",
  EMAIL = "email",
}

export type EmailTemplateConfirmAction = () => Promise<void> | void;

export interface EmailTemplateConfirmConfig extends Partial<ConfirmModalProps> {
  action: EmailTemplateConfirmAction;
}

export interface EmailTemplateFormActionsProps {
  isEdit: boolean;
  isSubmitting: boolean;
  onValidate: (onValid: () => void) => () => Promise<void>;
  onSave: () => Promise<void>;
}
