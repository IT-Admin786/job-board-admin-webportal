export enum EmailTemplateVariableTypeEnum {
  TEXT = "text",
  NUMBER = "number",
  DATE = "date",
  URL = "url",
  EMAIL = "email",
}

export interface EmailTemplateFormActionsProps {
  isEdit: boolean;
  isSubmitting: boolean;
  onValidate: (onValid: () => void) => () => Promise<void>;
  onSave: () => Promise<void>;
}
