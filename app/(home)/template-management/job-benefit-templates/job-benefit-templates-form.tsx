"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

import { HtmlEditorWithLabel } from "@/components/common";
import InputWithLabel from "@/components/common/input-with-label";
import { PageHeading } from "@/components/common/page-heading";
import { SwitchInput } from "@/components/common/switch-input";
import { TextareaWithLabel } from "@/components/common/textarea-with-label";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { FieldSet } from "@/components/ui/field";

import {
  createJobBenefitTemplate,
  updateJobBenefitTemplate,
} from "@/lib/api/template-management/job-benefit-templates";
import { PATHS } from "@/lib/constants";
import { JOB_PLACEHOLDER_FIELDS } from "@/lib/constants/template-management";
import {
  ApiJobBenefitTemplate,
  jobBenefitTemplateDefaultValue,
  JobBenefitTemplateFormValues,
  jobBenefitTemplateSchema,
} from "@/lib/schemas/template-management/job-benefit-template";
import { getApiMessage } from "@/lib/utils";

interface JobBenefitTemplateFormProps {
  defaultValues?: ApiJobBenefitTemplate;
}

export function JobBenefitTemplateForm({
  defaultValues,
}: JobBenefitTemplateFormProps) {
  const isEdit = defaultValues !== undefined;
  const operation = isEdit ? "Update" : "Create";
  const router = useRouter();

  const {
    handleSubmit,
    reset,
    control,
    formState: { isSubmitting },
  } = useForm<JobBenefitTemplateFormValues>({
    resolver: zodResolver(jobBenefitTemplateSchema),
    defaultValues: jobBenefitTemplateDefaultValue,
    mode: "onSubmit",
    reValidateMode: "onSubmit",
  });

  const { mutateAsync: createJobBenefitTemplateMutation } = useMutation({
    mutationFn: createJobBenefitTemplate,
  });

  const { mutateAsync: updateJobBenefitTemplateMutation } = useMutation({
    mutationFn: updateJobBenefitTemplate,
  });

  const onSubmit = async (payload: JobBenefitTemplateFormValues) => {
    const response = isEdit
      ? await updateJobBenefitTemplateMutation({
          jobBenefitTemplateId: defaultValues.jobBenefitTemplateId,
          jobBenefitTemplate: payload,
        })
      : await createJobBenefitTemplateMutation(payload);

    if (!response.success) {
      toast.error(getApiMessage(response));
      return;
    }
    toast.success(getApiMessage(response));
    router.push(PATHS.TEMPLATE_MANAGEMENT.JOB_BENEFIT_TEMPLATES);
  };

  useEffect(() => {
    if (isEdit) {
      reset({
        name: defaultValues.name,
        description: defaultValues.description,
        content: defaultValues.content,
        deactivated: Boolean(defaultValues.deactivatedAt),
      });
    }
  }, [defaultValues, isEdit, reset]);

  return (
    <div className="space-y-4">
      <div>
        <PageHeading>{operation} Job Benefit Template</PageHeading>
        <div className="text-muted-foreground">
          {operation} {!isEdit ? "a new" : ""} job benefit template here.
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        <Card>
          <CardContent className="space-y-6">
            <FieldSet>
              <Controller
                name="name"
                control={control}
                render={({ field, fieldState }) => (
                  <InputWithLabel
                    label="Name"
                    inputProps={{
                      ...field,
                      autoComplete: "off",
                      placeholder: "Enter job benefit template name",
                      disabled: isSubmitting,
                    }}
                    required
                    containerClassName="lg:col-span-8 md:col-span-8 col-span-8"
                    error={fieldState.error?.message}
                  />
                )}
              />
              <Controller
                name="description"
                control={control}
                render={({ field, fieldState }) => (
                  <TextareaWithLabel
                    label="Description"
                    required
                    className="lg:col-span-8 md:col-span-8 col-span-8"
                    textareaProps={{
                      ...field,
                      rows: 2,
                      maxLength: 255,
                      placeholder:
                        "A one-line summary employers see when choosing this template",
                      disabled: isSubmitting,
                    }}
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
                    startLabel={"Inactive"}
                    endLabel={"Active"}
                    checked={!field.value}
                    onCheckedChange={(checked) => field.onChange(!checked)}
                    disabled={isSubmitting}
                    error={fieldState.error?.message}
                  />
                )}
              />
              <Controller
                name="content"
                control={control}
                render={({ field, fieldState }) => (
                  <HtmlEditorWithLabel
                    label="Content"
                    required
                    className="col-span-12 md:col-span-12 lg:col-span-12"
                    editorProps={{
                      ref: field.ref,
                      value: field.value,
                      onChange: field.onChange,
                      onBlur: field.onBlur,
                      variant: "full",
                      disabled: isSubmitting,
                      placeholder: "Write the template content...",
                      insertableFields: JOB_PLACEHOLDER_FIELDS,
                    }}
                    error={fieldState.error?.message}
                  />
                )}
              />
            </FieldSet>

            <div className="flex justify-end gap-2">
              <Button
                type="button"
                variant="outline"
                disabled={isSubmitting}
                onClick={() =>
                  router.push(PATHS.TEMPLATE_MANAGEMENT.JOB_BENEFIT_TEMPLATES)
                }
              >
                Cancel
              </Button>
              <Button type="submit" loading={isSubmitting}>
                {operation}
              </Button>
            </div>
          </CardContent>
        </Card>
      </form>
    </div>
  );
}
