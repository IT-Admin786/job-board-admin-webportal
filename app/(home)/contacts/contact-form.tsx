"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

import { AvatarImageInput } from "@/components/common/avatar-image-input";
import { DatePicker } from "@/components/common/date-picker";
import InputWithLabel from "@/components/common/input-with-label";
import { PasswordInputField } from "@/components/common/password-input-field";
import { TextareaWithLabel } from "@/components/common/textarea-with-label";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Field,
  FieldError,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";

import { createContact, updateContact } from "@/lib/api/auth/contacts";
import { getRoles } from "@/lib/api/auth/roles";
import { DateFormat, DEFAULT_API_ERROR_MESSAGE, PATHS } from "@/lib/constants";
import { GENDER_OPTIONS } from "@/lib/constants/contact";
import {
  ApiContact,
  Contact,
  contactDefaultValues,
  contactSchema,
  createContactSchema,
} from "@/lib/schemas/auth/contact";
import { Gender } from "@/lib/types";
import { getApiMessage, safeDateFormat } from "@/lib/utils";

interface ContactFormProps {
  defaultValues?: ApiContact;
}

export function ContactForm({ defaultValues }: ContactFormProps) {
  const isEdit = defaultValues !== undefined;
  const {
    handleSubmit,
    control,
    reset,
    formState: { isSubmitting },
  } = useForm<Contact>({
    resolver: zodResolver(isEdit ? contactSchema : createContactSchema),
    defaultValues: defaultValues ?? contactDefaultValues,
  });
  const operation = isEdit ? "Update" : "Create";
  const router = useRouter();

  const { data: rolesResponse } = useQuery({
    queryKey: ["roles-for-select"],
    queryFn: () => getRoles({}),
  });
  const roles = rolesResponse?.data ?? [];

  const { mutateAsync: createContactMutation } = useMutation({
    mutationFn: createContact,
  });

  const { mutateAsync: updateContactMutation } = useMutation({
    mutationFn: updateContact,
  });

  const onSubmit = async (payload: Contact) => {
    let success = false;
    let message = DEFAULT_API_ERROR_MESSAGE;
    const status = payload.status;

    if (payload.status !== undefined) {
      payload.status = !status;
    }

    if (isEdit) {
      const response = await updateContactMutation({
        contactId: defaultValues.contactId,
        contact: payload,
      });
      success = response.success;
      message = getApiMessage(response);
    } else {
      const response = await createContactMutation(payload);
      success = response.success;
      message = getApiMessage(response);
    }

    if (success) {
      toast.success(message);
      router.push(PATHS.CONTACT.CONTACT_LIST);
    } else {
      toast.error(message);
    }
  };

  useEffect(() => {
    if (isEdit) {
      reset({
        ...defaultValues,
        status: !Boolean(defaultValues.deactivatedAt),
      });
    }
  }, [defaultValues, isEdit, reset]);

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold">{operation} Contact</h1>
        <div className="text-muted-foreground">
          {operation} {!isEdit ? "a new" : ""} contact
        </div>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col md:flex-row gap-2"
      >
        <Card className="md:w-1/3 shrink-0">
          <CardContent>
            <FieldSet>
              <FieldLegend className="flex items-center gap-2 w-full justify-between">
                Personal Details
                <Controller
                  name="status"
                  control={control}
                  render={({ field }) => (
                    <Switch
                      className="w-auto"
                      disabled={isSubmitting}
                      checked={field.value ?? undefined}
                      onCheckedChange={field.onChange}
                    />
                  )}
                />
              </FieldLegend>

              <Controller
                name="avatar"
                control={control}
                render={({ field, fieldState }) => (
                  <AvatarImageInput
                    value={field.value}
                    onChange={field.onChange}
                    error={fieldState.error?.message}
                    disabled={isSubmitting}
                    containerClassName="md:col-span-12 lg:col-span-12 flex items-center"
                  />
                )}
              />

              <Controller
                name="firstName"
                control={control}
                render={({ field, fieldState }) => (
                  <InputWithLabel
                    label="First Name"
                    inputProps={{
                      ...field,
                      placeholder: "e.g. John",
                      autoComplete: "off",
                      disabled: isSubmitting,
                    }}
                    containerClassName="md:col-span-12 lg:col-span-12"
                    required
                    error={fieldState.error?.message}
                  />
                )}
              />

              <Controller
                name="lastName"
                control={control}
                render={({ field, fieldState }) => (
                  <InputWithLabel
                    label="Last Name"
                    inputProps={{
                      ...field,
                      placeholder: "e.g. Doe",
                      autoComplete: "off",
                      disabled: isSubmitting,
                    }}
                    required
                    containerClassName="md:col-span-12 lg:col-span-12"
                    error={fieldState.error?.message}
                  />
                )}
              />

              <Controller
                name="roleId"
                control={control}
                render={({ field, fieldState }) => (
                  <Field className="lg:col-span-12 md:col-span-12">
                    <FieldLabel>
                      Role<span className="text-red-500"> *</span>
                    </FieldLabel>
                    <div className="w-full space-y-1">
                      <Select
                        value={field.value ?? ""}
                        onValueChange={field.onChange}
                        disabled={isSubmitting}
                      >
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Select role" />
                        </SelectTrigger>
                        <SelectContent>
                          {roles.map((role) => (
                            <SelectItem key={role.roleId} value={role.roleId}>
                              {role.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {fieldState.error && (
                        <FieldError>{fieldState.error.message}</FieldError>
                      )}
                    </div>
                  </Field>
                )}
              />

              <Controller
                name="gender"
                control={control}
                render={({ field, fieldState }) => (
                  <Field className="md:col-span-12 lg:col-span-12">
                    <FieldLabel>Gender</FieldLabel>
                    <div className="w-full space-y-1">
                      <Select
                        value={field.value ?? ""}
                        onValueChange={(gender) => {
                          field.onChange(gender as Gender);
                        }}
                        disabled={isSubmitting}
                      >
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Select gender" />
                        </SelectTrigger>
                        <SelectContent>
                          {GENDER_OPTIONS.map((option) => (
                            <SelectItem
                              key={option.value}
                              value={String(option.value)}
                            >
                              {option.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {fieldState.error && (
                        <FieldError>{fieldState.error.message}</FieldError>
                      )}
                    </div>
                  </Field>
                )}
              />

              <Controller
                name="dob"
                control={control}
                render={({ field, fieldState }) => (
                  <DatePicker
                    fieldClassName="md:col-span-12 lg:col-span-12"
                    label="Date of Birth"
                    selected={field.value ? new Date(field.value) : undefined}
                    defaultMonth={
                      field.value ? new Date(field.value) : undefined
                    }
                    onSelect={(date) => {
                      field.onChange(
                        safeDateFormat(
                          date,
                          DateFormat.DATE_IN_Y_M_D,
                          field.value,
                        ),
                      );
                    }}
                    error={fieldState.error?.message}
                  />
                )}
              />

              <Controller
                name="bio"
                control={control}
                render={({ field, fieldState }) => (
                  <TextareaWithLabel
                    className="md:col-span-12 lg:col-span-12"
                    label="Bio"
                    textareaProps={{
                      ...field,
                      placeholder: "A short bio about the contact",
                      disabled: isSubmitting,
                    }}
                    error={fieldState.error?.message}
                  />
                )}
              />
            </FieldSet>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="space-y-8">
            <FieldSet>
              <FieldLegend>Email Addresses</FieldLegend>

              <Controller
                name="email"
                control={control}
                render={({ field, fieldState }) => (
                  <InputWithLabel
                    label="Email"
                    inputProps={{
                      ...field,
                      type: "email",
                      placeholder: "e.g. john.doe@example.com",
                      autoComplete: "off",
                      disabled: isSubmitting,
                    }}
                    required
                    error={fieldState.error?.message}
                  />
                )}
              />

              {!isEdit && (
                <Controller
                  name="password"
                  control={control}
                  render={({ field, fieldState }) => (
                    <PasswordInputField
                      label="Password"
                      inputProps={{
                        ...field,
                        placeholder: "e.g. S3curePass!",
                        autoComplete: "new-password",
                        disabled: isSubmitting,
                      }}
                      required
                      error={fieldState.error?.message}
                    />
                  )}
                />
              )}

              <Controller
                name="alternateEmail"
                control={control}
                render={({ field, fieldState }) => (
                  <InputWithLabel
                    label="Alternate Email"
                    inputProps={{
                      ...field,
                      type: "email",
                      placeholder: "e.g. john.doe.alt@example.com",
                      autoComplete: "off",
                      disabled: isSubmitting,
                    }}
                    error={fieldState.error?.message}
                  />
                )}
              />

              <Controller
                name="workEmail"
                control={control}
                render={({ field, fieldState }) => (
                  <InputWithLabel
                    label="Work Email"
                    inputProps={{
                      ...field,
                      type: "email",
                      placeholder: "e.g. john.doe@work.com",
                      autoComplete: "off",
                      disabled: isSubmitting,
                    }}
                    error={fieldState.error?.message}
                  />
                )}
              />

              <Controller
                name="alternateWorkEmail"
                control={control}
                render={({ field, fieldState }) => (
                  <InputWithLabel
                    label="Alternate Work Email"
                    inputProps={{
                      ...field,
                      type: "email",
                      placeholder: "e.g. john.doe.alt@work.com",
                      autoComplete: "off",
                      disabled: isSubmitting,
                    }}
                    error={fieldState.error?.message}
                  />
                )}
              />
            </FieldSet>

            <FieldSet>
              <FieldLegend>Mobile Numbers</FieldLegend>

              <Controller
                name="mobileCountryCode"
                control={control}
                render={({ field, fieldState }) => (
                  <InputWithLabel
                    label="Mobile Country Code"
                    inputProps={{
                      ...field,
                      placeholder: "e.g. 1",
                      autoComplete: "off",
                      disabled: isSubmitting,
                    }}
                    required
                    error={fieldState.error?.message}
                  />
                )}
              />

              <Controller
                name="mobile"
                control={control}
                render={({ field, fieldState }) => (
                  <InputWithLabel
                    label="Mobile Number"
                    inputProps={{
                      ...field,
                      placeholder: "e.g. 5551234567",
                      autoComplete: "off",
                      disabled: isSubmitting,
                    }}
                    required
                    error={fieldState.error?.message}
                  />
                )}
              />

              <Controller
                name="alternateMobileCountryCode"
                control={control}
                render={({ field, fieldState }) => (
                  <InputWithLabel
                    label="Alternate Mobile Country Code"
                    inputProps={{
                      ...field,
                      placeholder: "e.g. 1",
                      autoComplete: "off",
                      disabled: isSubmitting,
                    }}
                    error={fieldState.error?.message}
                  />
                )}
              />

              <Controller
                name="alternateMobile"
                control={control}
                render={({ field, fieldState }) => (
                  <InputWithLabel
                    label="Alternate Mobile Number"
                    inputProps={{
                      ...field,
                      placeholder: "e.g. 5559876543",
                      autoComplete: "off",
                      disabled: isSubmitting,
                    }}
                    error={fieldState.error?.message}
                  />
                )}
              />

              <Controller
                name="workMobileCountryCode"
                control={control}
                render={({ field, fieldState }) => (
                  <InputWithLabel
                    label="Work Mobile Country Code"
                    inputProps={{
                      ...field,
                      placeholder: "e.g. 1",
                      autoComplete: "off",
                      disabled: isSubmitting,
                    }}
                    error={fieldState.error?.message}
                  />
                )}
              />

              <Controller
                name="workMobile"
                control={control}
                render={({ field, fieldState }) => (
                  <InputWithLabel
                    label="Work Mobile Number"
                    inputProps={{
                      ...field,
                      placeholder: "e.g. 5551112222",
                      autoComplete: "off",
                      disabled: isSubmitting,
                    }}
                    error={fieldState.error?.message}
                  />
                )}
              />
            </FieldSet>

            <FieldSet>
              <FieldLegend>Education</FieldLegend>

              <Controller
                name="creditsBeyondDegree"
                control={control}
                render={({ field, fieldState }) => (
                  <InputWithLabel
                    label="Credits Beyond Degree"
                    inputProps={{
                      ...field,
                      value: field.value as string,
                      type: "number",
                      placeholder: "e.g. 12",
                      autoComplete: "off",
                      disabled: isSubmitting,
                    }}
                    error={fieldState.error?.message}
                  />
                )}
              />
            </FieldSet>

            <FieldSet>
              <FieldLegend>Links</FieldLegend>

              <Controller
                name="websiteUrl"
                control={control}
                render={({ field, fieldState }) => (
                  <InputWithLabel
                    label="Website URL"
                    inputProps={{
                      ...field,
                      type: "url",
                      placeholder: "https://example.com",
                      autoComplete: "off",
                      disabled: isSubmitting,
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
                onClick={() => router.push(PATHS.CONTACT.CONTACT_LIST)}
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
