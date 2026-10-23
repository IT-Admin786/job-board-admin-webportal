import { Controller, useFieldArray, useFormContext } from "react-hook-form";

import { SwitchInput } from "@/components/common/switch-input";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";

import {
  EMAIL_TYPE_OPTIONS,
  MOBILE_TYPE_OPTIONS,
} from "@/lib/constants/contact";
import {
  ContactInfo,
  getContactEmailDefaultValues,
  getContactMobileDefaultValues,
} from "@/lib/schemas/auth/contact";
import { SelectOption } from "@/lib/types";
import { ContactFormSection, RemoveRowButton } from "./contact-form-section";

interface ContactInfoStepProps {
  contactId: string;
  disabled?: boolean;
}

export default function ContactInfoStep({
  contactId,
  disabled,
}: ContactInfoStepProps) {
  const {
    control,
    setValue,
    formState: { errors },
  } = useFormContext<ContactInfo>();

  const {
    fields: emailFields,
    append: appendEmail,
    remove: removeEmail,
  } = useFieldArray({ control, name: "emails" });

  const {
    fields: mobileFields,
    append: appendMobile,
    remove: removeMobile,
  } = useFieldArray({ control, name: "mobiles" });

  return (
    <div className="space-y-6">
      <ContactFormSection
        legend="Emails"
        addLabel="Add Email"
        emptyText="No emails added yet."
        isEmpty={emailFields.length === 0}
        error={errors.emails?.root?.message ?? errors.emails?.message}
        disabled={disabled}
        onAdd={() => appendEmail(getContactEmailDefaultValues(contactId))}
      >
        {emailFields.map((emailField, index) => (
          <div
            key={emailField.id}
            className="col-span-full grid grid-cols-12 items-start gap-2"
          >
            <Controller
              name={`emails.${index}.email`}
              control={control}
              render={({ field, fieldState }) => (
                <Field className="col-span-12 sm:col-span-4 md:col-span-4 lg:col-span-4">
                  <Input
                    {...field}
                    onChange={(event) => {
                      field.onChange(event);
                      setValue(`emails.${index}.verified`, false);
                    }}
                    type="email"
                    placeholder="e.g. john@example.com"
                    autoComplete="off"
                    aria-label={`Email ${index + 1}`}
                    aria-invalid={Boolean(fieldState.error)}
                    disabled={disabled}
                    error={fieldState.error?.message}
                    errorClassName="mt-1"
                  />
                </Field>
              )}
            />

            <Controller
              name={`emails.${index}.emailType`}
              control={control}
              render={({ field }) => (
                <TypeSelect
                  label={`Email ${index + 1} type`}
                  value={field.value}
                  options={EMAIL_TYPE_OPTIONS}
                  disabled={disabled}
                  onChange={field.onChange}
                />
              )}
            />

            <Controller
              name={`emails.${index}.verified`}
              control={control}
              render={({ field }) => (
                <VerifiedSwitch
                  label={`Email ${index + 1} verified`}
                  checked={field.value ?? false}
                  disabled={disabled}
                  onChange={field.onChange}
                />
              )}
            />

            <RemoveRowButton
              className="col-span-1 justify-self-end sm:col-span-1 md:col-span-1 lg:col-span-1"
              label={`Remove email ${index + 1}`}
              disabled={disabled || emailFields.length === 1}
              onClick={() => removeEmail(index)}
            />
          </div>
        ))}
      </ContactFormSection>

      <Separator />

      <ContactFormSection
        legend="Phone Numbers"
        addLabel="Add Phone"
        emptyText="No phone numbers added yet."
        isEmpty={mobileFields.length === 0}
        error={errors.mobiles?.root?.message ?? errors.mobiles?.message}
        disabled={disabled}
        onAdd={() => appendMobile(getContactMobileDefaultValues(contactId))}
      >
        {mobileFields.map((mobileField, index) => (
          <div
            key={mobileField.id}
            className="col-span-full grid grid-cols-12 items-start gap-3"
          >
            <Controller
              name={`mobiles.${index}.mobile`}
              control={control}
              render={({ field, fieldState }) => (
                <Field className="col-span-12 sm:col-span-4 md:col-span-4 lg:col-span-4">
                  <Input
                    {...field}
                    value={field.value ?? ""}
                    onChange={(event) => {
                      field.onChange(event);
                      setValue(`mobiles.${index}.verified`, false);
                    }}
                    type="tel"
                    placeholder="e.g. 8767876789"
                    autoComplete="off"
                    aria-label={`Phone number ${index + 1}`}
                    aria-invalid={Boolean(fieldState.error)}
                    disabled={disabled}
                    error={fieldState.error?.message}
                    errorClassName="mt-1"
                  />
                </Field>
              )}
            />

            <Controller
              name={`mobiles.${index}.mobileType`}
              control={control}
              render={({ field }) => (
                <TypeSelect
                  label={`Phone number ${index + 1} type`}
                  value={field.value}
                  options={MOBILE_TYPE_OPTIONS}
                  disabled={disabled}
                  onChange={field.onChange}
                />
              )}
            />

            <Controller
              name={`mobiles.${index}.verified`}
              control={control}
              render={({ field }) => (
                <VerifiedSwitch
                  label={`Phone number ${index + 1} verified`}
                  checked={field.value ?? false}
                  disabled={disabled}
                  onChange={field.onChange}
                />
              )}
            />

            <RemoveRowButton
              className="col-span-1 justify-self-end sm:col-span-1 md:col-span-1 lg:col-span-1"
              label={`Remove phone number ${index + 1}`}
              disabled={disabled}
              onClick={() => removeMobile(index)}
            />
          </div>
        ))}
      </ContactFormSection>
    </div>
  );
}

interface TypeSelectProps {
  label: string;
  value?: string;
  options: SelectOption[];
  disabled?: boolean;
  onChange: (value: string) => void;
}

function TypeSelect({
  label,
  value,
  options,
  disabled,
  onChange,
}: TypeSelectProps) {
  return (
    <Field className="col-span-6 sm:col-span-4 md:col-span-4 lg:col-span-4">
      <Select value={value ?? ""} onValueChange={onChange} disabled={disabled}>
        <SelectTrigger className="w-full" aria-label={label}>
          <SelectValue placeholder="Select type" />
        </SelectTrigger>
        <SelectContent>
          {options.map((option) => (
            <SelectItem key={option.value} value={String(option.value)}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </Field>
  );
}

interface VerifiedSwitchProps {
  label: string;
  checked: boolean;
  disabled?: boolean;
  onChange: (checked: boolean) => void;
}

function VerifiedSwitch({
  label,
  checked,
  disabled,
  onChange,
}: VerifiedSwitchProps) {
  return (
    <SwitchInput
      className="col-span-5 min-h-9 justify-center sm:col-span-3 md:col-span-3 lg:col-span-3"
      endLabel="Verified"
      aria-label={label}
      checked={checked}
      onCheckedChange={onChange}
      disabled={disabled}
    />
  );
}
