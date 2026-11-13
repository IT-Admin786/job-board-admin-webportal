import { SelectOption } from "@/lib/types";
import { EmailTemplateVariableTypeEnum } from "@/lib/types/template-management/email-template";

export const EMAIL_TEMPLATE_VARIABLE_TYPE_OPTIONS: SelectOption[] = [
  { label: "Text", value: EmailTemplateVariableTypeEnum.TEXT },
  { label: "Number", value: EmailTemplateVariableTypeEnum.NUMBER },
  { label: "Date", value: EmailTemplateVariableTypeEnum.DATE },
  { label: "URL", value: EmailTemplateVariableTypeEnum.URL },
  { label: "Email", value: EmailTemplateVariableTypeEnum.EMAIL },
];

export const EMAIL_TEMPLATE_VARIABLE_NAME_REGEX = /^[a-zA-Z][a-zA-Z0-9_]*$/;

export const FIELD_CHIP_REGEX =
  /<span[^>]*data-field-path="([^"]+)"[^>]*>[\s\S]*?<\/span>/g;
export const TEMPLATE_PLACEHOLDER_REGEX =
  /\{\{\s*([a-zA-Z][a-zA-Z0-9_]*)\s*\}\}/g;
