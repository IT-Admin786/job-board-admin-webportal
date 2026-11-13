import z from "zod";

import { EMAIL_TEMPLATE_VARIABLE_NAME_REGEX } from "@/lib/constants/email-template";
import {
  descriptionSchema,
  htmlSchema,
  nameSchema,
  stringSchema,
} from "@/lib/schemas/common";
import { EmailTemplateVariableTypeEnum } from "@/lib/types/template-management";
import { getPlaceholderNames } from "@/lib/utils/email-templates/email-templates";

export const emailTemplateVariableSchema = z.object({
  name: nameSchema({
    name: "Variable name",
    regex: EMAIL_TEMPLATE_VARIABLE_NAME_REGEX,
  }),
  type: z.enum(EmailTemplateVariableTypeEnum, "Variable type is required"),
  isRequired: z.boolean(),
});

const emailTemplateVariablesSchema = z
  .array(emailTemplateVariableSchema)
  .superRefine((variables, ctx) => {
    const seenNames = new Set<string>();

    variables.forEach((variable, index) => {
      if (seenNames.has(variable.name)) {
        ctx.addIssue({
          code: "custom",
          message: "Variable name must be unique",
          path: [index, "name"],
        });
      }
      seenNames.add(variable.name);
    });
  });

const emailTemplatePlainSchema = {
  name: nameSchema({ name: "Name", regex: /.*/ }),
  description: descriptionSchema({ name: "Description" }).nullish(),
  subject: stringSchema({ name: "Subject" }).min(1, "Subject is required."),
  html: htmlSchema({ name: "Body", required: true }),
  text: stringSchema({ name: "Text" }).nullish(),
  variables: emailTemplateVariablesSchema,
};

export const emailTemplateSchema = z
  .object(emailTemplatePlainSchema)
  .extend({
    deactivated: z.boolean(),
  })
  .superRefine(({ subject, html, variables }, ctx) => {
    const definedNames = new Set(variables.map((variable) => variable.name));
    const contentFields = { subject, html };

    Object.entries(contentFields).forEach(([fieldName, content]) => {
      const undefinedNames = getPlaceholderNames(content).filter(
        (name) => !definedNames.has(name),
      );

      if (undefinedNames.length > 0) {
        ctx.addIssue({
          code: "custom",
          path: [fieldName],
          message: `Undefined ${undefinedNames.length > 1 ? "variables" : "variable"}: ${undefinedNames
            .map((name) => `{{${name}}}`)
            .join(", ")}. Add them under Variables.`,
        });
      }
    });
  });

export type EmailTemplateVariable = z.infer<typeof emailTemplateVariableSchema>;
export type EmailTemplateFormValues = z.infer<typeof emailTemplateSchema>;

export const emailTemplateVariableDefaultValue: EmailTemplateVariable = {
  name: "",
  type: EmailTemplateVariableTypeEnum.TEXT,
  isRequired: false,
};

export const emailTemplateDefaultValue: EmailTemplateFormValues = {
  name: "",
  description: "",
  subject: "",
  html: "",
  text: "",
  variables: [],
  deactivated: false,
};

export const emailTemplateApiSchema = z
  .object(emailTemplatePlainSchema)
  .extend({
    emailTemplateId: z.string(),
    deactivatedAt: z.coerce.date().nullable(),
    createdAt: z.coerce.date().optional(),
    updatedAt: z.coerce.date().nullable().optional(),
  });

export const emailTemplateApiDataSchema = z.array(emailTemplateApiSchema);

export type ApiEmailTemplate = z.infer<typeof emailTemplateApiSchema>;
export type EmailTemplateData = ApiEmailTemplate[];
