"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { Mail } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { Controller, useFieldArray, useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";

import { HtmlEditorWithLabel } from "@/components/common";
import InputWithLabel from "@/components/common/input-with-label";
import { PageHeading } from "@/components/common/page-heading";
import { SwitchInput } from "@/components/common/switch-input";
import { TextareaWithLabel } from "@/components/common/textarea-with-label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { FieldSet } from "@/components/ui/field";
import { EmailTemplateFormActions } from "@/app/(home)/template-management/email-template/email-template-form-actions";
import { EmailTemplateSubjectField } from "@/app/(home)/template-management/email-template/email-template-subject-field";
import { EmailTemplateVariableModal } from "@/app/(home)/template-management/email-template/email-template-variable-modal";

import {
  createEmailTemplate,
  updateEmailTemplate,
} from "@/lib/api/template-management/email-templates";
import { PATHS } from "@/lib/constants";
import { EMAIL_TEMPLATE_VARIABLE_NAME_REGEX } from "@/lib/constants/email-template";
import {
  ApiEmailTemplate,
  emailTemplateDefaultValue,
  EmailTemplateFormValues,
  emailTemplateSchema,
  EmailTemplateVariable,
} from "@/lib/schemas/template-management/email-template";
import {
  InsertableFieldCreator,
  InsertableFieldLabels,
  InsertFieldHandler,
} from "@/lib/types/common-components";
import { getApiMessage } from "@/lib/utils";
import {
  fieldChipsToPlaceholders,
  htmlToPlainText,
  placeholdersToFieldChips,
} from "@/lib/utils/email-templates/email-templates";

interface EmailTemplateFormProps {
  defaultValues?: ApiEmailTemplate;
}

export function EmailTemplateForm({ defaultValues }: EmailTemplateFormProps) {
  const isEdit = defaultValues !== undefined;
  const operation = isEdit ? "Update" : "Create";
  const router = useRouter();

  const {
    handleSubmit,
    reset,
    control,
    formState: { isSubmitting },
  } = useForm<EmailTemplateFormValues>({
    resolver: zodResolver(emailTemplateSchema),
    defaultValues: emailTemplateDefaultValue,
    mode: "onSubmit",
    reValidateMode: "onChange",
  });

  const variablesFieldArray = useFieldArray({ control, name: "variables" });

  const [variables] = useWatch({
    control,
    name: ["variables"],
  });

  const variableNames = useMemo(
    () =>
      [...new Set(variables.map((variable) => variable.name))].filter((name) =>
        EMAIL_TEMPLATE_VARIABLE_NAME_REGEX.test(name),
      ),
    [variables],
  );

  const insertableFields = useMemo<InsertableFieldLabels>(
    () => Object.fromEntries(variableNames.map((name) => [name, name])),
    [variableNames],
  );

  const [pendingVariableInsert, setPendingVariableInsert] =
    useState<InsertFieldHandler | null>(null);

  const variableCreator: InsertableFieldCreator = {
    label: "Add new variable",
    onAddNew: (insertField) => setPendingVariableInsert(() => insertField),
  };

  const onVariableModalSave = (variable: EmailTemplateVariable) => {
    variablesFieldArray.append(variable);
    pendingVariableInsert?.(variable.name, variable.name);
  };

  const { mutateAsync: createEmailTemplateMutation } = useMutation({
    mutationFn: createEmailTemplate,
  });

  const { mutateAsync: updateEmailTemplateMutation } = useMutation({
    mutationFn: updateEmailTemplate,
  });

  const onSubmit = async (values: EmailTemplateFormValues) => {
    const payload: EmailTemplateFormValues = {
      ...values,
      html: fieldChipsToPlaceholders(values.html),
      text: htmlToPlainText(values.html),
    };

    const response = isEdit
      ? await updateEmailTemplateMutation({
          emailTemplateId: defaultValues.emailTemplateId,
          emailTemplate: payload,
        })
      : await createEmailTemplateMutation(payload);

    if (!response.success) {
      toast.error(getApiMessage(response));
      return;
    }
    toast.success(getApiMessage(response));
    router.push(PATHS.TEMPLATE_MANAGEMENT.EMAIL_TEMPLATES);
  };

  useEffect(() => {
    if (isEdit) {
      reset({
        name: defaultValues.name,
        description: defaultValues.description ?? "",
        subject: defaultValues.subject,
        html: placeholdersToFieldChips(defaultValues.html),
        text: defaultValues.text ?? "",
        variables: defaultValues.variables,
        deactivated: Boolean(defaultValues.deactivatedAt),
      });
    }
  }, [defaultValues, isEdit, reset]);

  return (
    <div className="space-y-4">
      <div>
        <PageHeading>{operation} Email Template</PageHeading>
        <div className="text-muted-foreground">
          {isEdit
            ? "Update the content and variables of this email template."
            : "Define the subject, body and variables for a new email template."}
        </div>
      </div>

      <form
        onSubmit={(event) => event.preventDefault()}
        autoComplete="off"
        className="space-y-4"
      >
        <div>
          <Card className="max-w-7/10 mx-auto">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Mail className="size-4 text-muted-foreground" />
                Email Content
              </CardTitle>
              <CardDescription>
                What recipients see in their inbox.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <FieldSet className="mb-4">
                <Controller
                  name="name"
                  control={control}
                  render={({ field, fieldState }) => (
                    <InputWithLabel
                      label="Name"
                      required
                      inputProps={{
                        ...field,
                        name: "emailTemplateName",
                        type: "text",
                        autoComplete: "off",
                        placeholder: "e.g. New Applicant Welcome",
                        disabled: isSubmitting,
                      }}
                      containerClassName="lg:col-span-8 md:col-span-8 col-span-8"
                      error={fieldState.error?.message}
                    />
                  )}
                />
                <Controller
                  name="deactivated"
                  control={control}
                  render={({ field, fieldState }) => (
                    <SwitchInput
                      label="Status"
                      startLabel="Inactive"
                      endLabel="Active"
                      checked={!field.value}
                      onCheckedChange={(checked) => field.onChange(!checked)}
                      disabled={isSubmitting}
                      error={fieldState.error?.message}
                    />
                  )}
                />
              </FieldSet>
              <FieldSet className="gap-6">
                <EmailTemplateSubjectField
                  control={control}
                  insertableFields={insertableFields}
                  creator={variableCreator}
                  disabled={isSubmitting}
                />

                <div className="col-span-12 space-y-2">
                  <Controller
                    name="description"
                    control={control}
                    render={({ field, fieldState }) => (
                      <TextareaWithLabel
                        label="Description"
                        className="col-span-12"
                        textareaProps={{
                          ...field,
                          autoComplete: "off",
                          placeholder: "e.g. Sent when a new contact signs up",
                          disabled: isSubmitting,
                        }}
                        error={fieldState.error?.message}
                      />
                    )}
                  />
                  <Controller
                    name="html"
                    control={control}
                    render={({ field, fieldState }) => (
                      <HtmlEditorWithLabel
                        label="Body"
                        required
                        editorProps={{
                          ref: field.ref,
                          value: field.value,
                          onChange: field.onChange,
                          onBlur: field.onBlur,
                          variant: "full",
                          disabled: isSubmitting,
                          placeholder: "Write your email message here...",
                          insertableFields,
                          insertableFieldCreator: variableCreator,
                        }}
                        error={fieldState.error?.message}
                      />
                    )}
                  />
                </div>
              </FieldSet>
            </CardContent>
          </Card>
        </div>

        <EmailTemplateFormActions
          isEdit={isEdit}
          isSubmitting={isSubmitting}
          onValidate={(onValid) => handleSubmit(onValid)}
          onSave={() => handleSubmit(onSubmit)()}
        />
      </form>

      <EmailTemplateVariableModal
        isOpen={pendingVariableInsert !== null}
        onClose={() => setPendingVariableInsert(null)}
        existingVariableNames={variableNames}
        onSave={onVariableModalSave}
      />
    </div>
  );
}
