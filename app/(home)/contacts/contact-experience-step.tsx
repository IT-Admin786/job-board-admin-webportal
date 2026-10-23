import {
  Controller,
  useFieldArray,
  useFormContext,
  useWatch,
} from "react-hook-form";

import { AddressAutofillField } from "@/components/common/address-autofill-field";
import InputWithLabel from "@/components/common/input-with-label";
import { SwitchInput } from "@/components/common/switch-input";
import { TextareaWithLabel } from "@/components/common/textarea-with-label";
import { FieldLegend } from "@/components/ui/field";
import { Separator } from "@/components/ui/separator";

import { EMPLOYER_ADDRESS_AUTOFILL_FIELD_MAP } from "@/lib/constants/contact";
import {
  ContactExperienceInfo,
  getContactEmploymentHistoryRowDefaultValues,
  getContactReferenceRowDefaultValues,
} from "@/lib/schemas/auth/contact";
import { FormDateInput } from "./contact-form-fields";
import {
  ContactFormEntry,
  ContactFormSection,
  OptionalFieldGroup,
} from "./contact-form-section";
import { SchoolSelect, toDefaultOption } from "./contact-master-data-selects";

interface ContactExperienceStepProps {
  contactId: string;
  disabled?: boolean;
}

interface ContactExperienceEntryProps {
  index: number;
  disabled?: boolean;
  onRemove: () => void;
}

function EmploymentHistoryEntry({
  index,
  disabled,
  onRemove,
}: ContactExperienceEntryProps) {
  const { control, setValue, getValues, clearErrors } =
    useFormContext<ContactExperienceInfo>();
  const employment = getValues(`employmentHistories.${index}`);
  const currentlyWorking = useWatch({
    control,
    name: `employmentHistories.${index}.currentlyWorking`,
  });

  const hasEmployerDetails = Boolean(
    employment.employerName ||
    employment.employerEmail ||
    employment.employerMobile ||
    employment.employerAddressLine1 ||
    employment.employerAddressLine2 ||
    employment.employerCity ||
    employment.employerState ||
    employment.employerZipcode,
  );

  const hasSupervisorDetails = Boolean(
    employment.supervisorName ||
    employment.supervisorEmail ||
    employment.supervisorMobile,
  );

  const clearEmployerDetails = () => {
    setValue(`employmentHistories.${index}.employerName`, null);
    setValue(`employmentHistories.${index}.employerEmail`, null);
    setValue(`employmentHistories.${index}.employerMobile`, null);
    setValue(`employmentHistories.${index}.employerAddressLine1`, null);
    setValue(`employmentHistories.${index}.employerAddressLine2`, null);
    setValue(`employmentHistories.${index}.employerCity`, null);
    setValue(`employmentHistories.${index}.employerState`, null);
    setValue(`employmentHistories.${index}.employerZipcode`, null);
    setValue(`employmentHistories.${index}.canContactEmployer`, true);
    clearErrors([
      `employmentHistories.${index}.employerName`,
      `employmentHistories.${index}.employerEmail`,
      `employmentHistories.${index}.employerMobile`,
      `employmentHistories.${index}.employerAddressLine1`,
      `employmentHistories.${index}.employerAddressLine2`,
      `employmentHistories.${index}.employerCity`,
      `employmentHistories.${index}.employerState`,
      `employmentHistories.${index}.employerZipcode`,
    ]);
  };

  const clearSupervisorDetails = () => {
    setValue(`employmentHistories.${index}.supervisorName`, null);
    setValue(`employmentHistories.${index}.supervisorEmail`, null);
    setValue(`employmentHistories.${index}.supervisorMobile`, null);
    clearErrors([
      `employmentHistories.${index}.supervisorName`,
      `employmentHistories.${index}.supervisorEmail`,
      `employmentHistories.${index}.supervisorMobile`,
    ]);
  };

  return (
    <ContactFormEntry
      title={`Employment ${index + 1}`}
      removeLabel={`Remove employment ${index + 1}`}
      disabled={disabled}
      onRemove={onRemove}
    >
      <SchoolSelect
        label="School"
        defaultOption={toDefaultOption(
          employment.schoolId,
          employment.schoolName,
        )}
        onChange={(option) => {
          setValue(
            `employmentHistories.${index}.schoolId`,
            option ? String(option.value) : null,
          );

          if (option) {
            setValue(`employmentHistories.${index}.schoolName`, option.label, {
              shouldValidate: true,
            });
          }
        }}
      />

      <Controller
        name={`employmentHistories.${index}.schoolName`}
        control={control}
        render={({ field, fieldState }) => (
          <InputWithLabel
            label="School Name"
            inputProps={{
              ...field,
              placeholder: "e.g. Campbell Pre-School",
              autoComplete: "off",
              disabled,
            }}
            error={fieldState.error?.message}
            required
          />
        )}
      />

      <Controller
        name={`employmentHistories.${index}.title`}
        control={control}
        render={({ field, fieldState }) => (
          <InputWithLabel
            label="Title"
            inputProps={{
              ...field,
              placeholder: "e.g. Special Education Teacher",
              autoComplete: "off",
              disabled,
            }}
            error={fieldState.error?.message}
            required
          />
        )}
      />

      <Controller
        name={`employmentHistories.${index}.fromDate`}
        control={control}
        render={({ field, fieldState }) => (
          <FormDateInput
            label="From Date"
            value={field.value}
            onChange={(date) => field.onChange(date ?? "")}
            error={fieldState.error?.message}
            disabled={disabled}
          />
        )}
      />

      <Controller
        name={`employmentHistories.${index}.toDate`}
        control={control}
        render={({ field, fieldState }) => (
          <FormDateInput
            label="To Date"
            value={currentlyWorking ? null : field.value}
            onChange={field.onChange}
            error={fieldState.error?.message}
            disabled={disabled || Boolean(currentlyWorking)}
          />
        )}
      />

      <Controller
        name={`employmentHistories.${index}.currentlyWorking`}
        control={control}
        render={({ field }) => (
          <SwitchInput
            label="Currently Working Here"
            checked={Boolean(field.value)}
            onCheckedChange={field.onChange}
            disabled={disabled}
          />
        )}
      />

      <OptionalFieldGroup
        title="Employer"
        addLabel="Add Employer Details"
        defaultOpen={hasEmployerDetails}
        disabled={disabled}
        onRemove={clearEmployerDetails}
      >
        <AddressAutofillField<ContactExperienceInfo>
          label="Search Employer Address"
          prefix={`employmentHistories.${index}`}
          fieldMap={EMPLOYER_ADDRESS_AUTOFILL_FIELD_MAP}
          disabled={disabled}
        />

        <Controller
          name={`employmentHistories.${index}.employerName`}
          control={control}
          render={({ field, fieldState }) => (
            <InputWithLabel
              label="Employer Name"
              inputProps={{
                ...field,
                value: field.value ?? "",
                onChange: (event) => field.onChange(event.target.value || null),
                placeholder: "e.g. Austin ISD",
                autoComplete: "off",
                disabled,
              }}
              error={fieldState.error?.message}
            />
          )}
        />

        <Controller
          name={`employmentHistories.${index}.employerEmail`}
          control={control}
          render={({ field, fieldState }) => (
            <InputWithLabel
              label="Employer Email"
              inputProps={{
                ...field,
                value: field.value ?? "",
                onChange: (event) => field.onChange(event.target.value || null),
                type: "email",
                placeholder: "e.g. hr@school.com",
                autoComplete: "off",
                disabled,
              }}
              error={fieldState.error?.message}
            />
          )}
        />

        <Controller
          name={`employmentHistories.${index}.employerMobile`}
          control={control}
          render={({ field, fieldState }) => (
            <InputWithLabel
              label="Employer Mobile"
              inputProps={{
                ...field,
                value: field.value ?? "",
                onChange: (event) => field.onChange(event.target.value || null),
                type: "tel",
                placeholder: "e.g. 8767876789",
                autoComplete: "off",
                disabled,
              }}
              error={fieldState.error?.message}
            />
          )}
        />

        <Controller
          name={`employmentHistories.${index}.employerAddressLine1`}
          control={control}
          render={({ field, fieldState }) => (
            <InputWithLabel
              label="Address Line 1"
              inputProps={{
                ...field,
                value: field.value ?? "",
                onChange: (event) => field.onChange(event.target.value || null),
                placeholder: "e.g. 1111 W 6th St",
                autoComplete: "off",
                disabled,
              }}
              error={fieldState.error?.message}
            />
          )}
        />

        <Controller
          name={`employmentHistories.${index}.employerAddressLine2`}
          control={control}
          render={({ field, fieldState }) => (
            <InputWithLabel
              label="Address Line 2"
              inputProps={{
                ...field,
                value: field.value ?? "",
                onChange: (event) => field.onChange(event.target.value || null),
                placeholder: "e.g. Suite 200",
                autoComplete: "off",
                disabled,
              }}
              error={fieldState.error?.message}
            />
          )}
        />

        <Controller
          name={`employmentHistories.${index}.employerCity`}
          control={control}
          render={({ field, fieldState }) => (
            <InputWithLabel
              label="City"
              inputProps={{
                ...field,
                value: field.value ?? "",
                onChange: (event) => field.onChange(event.target.value || null),
                placeholder: "e.g. Austin",
                autoComplete: "off",
                disabled,
              }}
              error={fieldState.error?.message}
            />
          )}
        />

        <Controller
          name={`employmentHistories.${index}.employerState`}
          control={control}
          render={({ field, fieldState }) => (
            <InputWithLabel
              label="State"
              inputProps={{
                ...field,
                value: field.value ?? "",
                onChange: (event) => field.onChange(event.target.value || null),
                placeholder: "e.g. Texas",
                autoComplete: "off",
                disabled,
              }}
              error={fieldState.error?.message}
            />
          )}
        />

        <Controller
          name={`employmentHistories.${index}.employerZipcode`}
          control={control}
          render={({ field, fieldState }) => (
            <InputWithLabel
              label="Zip Code"
              inputProps={{
                ...field,
                value: field.value ?? "",
                onChange: (event) => field.onChange(event.target.value || null),
                placeholder: "e.g. 73301",
                autoComplete: "off",
                disabled,
              }}
              error={fieldState.error?.message}
            />
          )}
        />

        <Controller
          name={`employmentHistories.${index}.canContactEmployer`}
          control={control}
          render={({ field }) => (
            <SwitchInput
              label="Can Contact Employer"
              checked={field.value}
              onCheckedChange={field.onChange}
              disabled={disabled}
            />
          )}
        />
      </OptionalFieldGroup>

      <OptionalFieldGroup
        title="Supervisor"
        addLabel="Add Supervisor Details"
        defaultOpen={hasSupervisorDetails}
        disabled={disabled}
        onRemove={clearSupervisorDetails}
      >
        <Controller
          name={`employmentHistories.${index}.supervisorName`}
          control={control}
          render={({ field, fieldState }) => (
            <InputWithLabel
              label="Supervisor Name"
              inputProps={{
                ...field,
                value: field.value ?? "",
                onChange: (event) => field.onChange(event.target.value || null),
                placeholder: "e.g. Jane Smith",
                autoComplete: "off",
                disabled,
              }}
              error={fieldState.error?.message}
            />
          )}
        />

        <Controller
          name={`employmentHistories.${index}.supervisorEmail`}
          control={control}
          render={({ field, fieldState }) => (
            <InputWithLabel
              label="Supervisor Email"
              inputProps={{
                ...field,
                value: field.value ?? "",
                onChange: (event) => field.onChange(event.target.value || null),
                type: "email",
                placeholder: "e.g. jane@school.com",
                autoComplete: "off",
                disabled,
              }}
              error={fieldState.error?.message}
            />
          )}
        />

        <Controller
          name={`employmentHistories.${index}.supervisorMobile`}
          control={control}
          render={({ field, fieldState }) => (
            <InputWithLabel
              label="Supervisor Mobile"
              inputProps={{
                ...field,
                value: field.value ?? "",
                onChange: (event) => field.onChange(event.target.value || null),
                type: "tel",
                placeholder: "e.g. 8767876789",
                autoComplete: "off",
                disabled,
              }}
              error={fieldState.error?.message}
            />
          )}
        />
      </OptionalFieldGroup>

      <Controller
        name={`employmentHistories.${index}.reasonForLeaving`}
        control={control}
        render={({ field, fieldState }) => (
          <TextareaWithLabel
            className="md:col-span-6 lg:col-span-6"
            label="Reason for Leaving"
            textareaProps={{
              ...field,
              value: field.value ?? "",
              onChange: (event) => field.onChange(event.target.value || null),
              placeholder: "Why the contact left this role",
              disabled,
            }}
            error={fieldState.error?.message}
          />
        )}
      />

      <Controller
        name={`employmentHistories.${index}.description`}
        control={control}
        render={({ field, fieldState }) => (
          <TextareaWithLabel
            className="md:col-span-6 lg:col-span-6"
            label="Description"
            textareaProps={{
              ...field,
              value: field.value ?? "",
              onChange: (event) => field.onChange(event.target.value || null),
              placeholder: "Responsibilities and achievements",
              disabled,
            }}
            error={fieldState.error?.message}
          />
        )}
      />
    </ContactFormEntry>
  );
}

function ReferenceEntry({
  index,
  disabled,
  onRemove,
}: ContactExperienceEntryProps) {
  const { control } = useFormContext<ContactExperienceInfo>();

  return (
    <ContactFormEntry
      title={`Reference ${index + 1}`}
      removeLabel={`Remove reference ${index + 1}`}
      disabled={disabled}
      onRemove={onRemove}
    >
      <Controller
        name={`references.${index}.firstName`}
        control={control}
        render={({ field, fieldState }) => (
          <InputWithLabel
            label="First Name"
            inputProps={{
              ...field,
              placeholder: "e.g. Jane",
              autoComplete: "off",
              disabled,
            }}
            error={fieldState.error?.message}
            required
          />
        )}
      />

      <Controller
        name={`references.${index}.lastName`}
        control={control}
        render={({ field, fieldState }) => (
          <InputWithLabel
            label="Last Name"
            inputProps={{
              ...field,
              placeholder: "e.g. Smith",
              autoComplete: "off",
              disabled,
            }}
            error={fieldState.error?.message}
            required
          />
        )}
      />

      <Controller
        name={`references.${index}.title`}
        control={control}
        render={({ field, fieldState }) => (
          <InputWithLabel
            label="Title"
            inputProps={{
              ...field,
              placeholder: "e.g. Principal",
              autoComplete: "off",
              disabled,
            }}
            error={fieldState.error?.message}
            required
          />
        )}
      />

      <Controller
        name={`references.${index}.relationship`}
        control={control}
        render={({ field, fieldState }) => (
          <InputWithLabel
            label="Relationship"
            inputProps={{
              ...field,
              placeholder: "e.g. Former Manager",
              autoComplete: "off",
              disabled,
            }}
            error={fieldState.error?.message}
            required
          />
        )}
      />

      <Controller
        name={`references.${index}.email`}
        control={control}
        render={({ field, fieldState }) => (
          <InputWithLabel
            label="Email"
            inputProps={{
              ...field,
              type: "email",
              placeholder: "e.g. jane@school.com",
              autoComplete: "off",
              disabled,
            }}
            error={fieldState.error?.message}
            required
          />
        )}
      />

      <Controller
        name={`references.${index}.mobile`}
        control={control}
        render={({ field, fieldState }) => (
          <InputWithLabel
            label="Mobile"
            inputProps={{
              ...field,
              type: "tel",
              placeholder: "e.g. 8767876789",
              autoComplete: "off",
              disabled,
            }}
            error={fieldState.error?.message}
            required
          />
        )}
      />

      <Controller
        name={`references.${index}.fromDate`}
        control={control}
        render={({ field, fieldState }) => (
          <FormDateInput
            label="Known From"
            value={field.value}
            onChange={(date) => field.onChange(date ?? "")}
            error={fieldState.error?.message}
            disabled={disabled}
          />
        )}
      />

      <Controller
        name={`references.${index}.toDate`}
        control={control}
        render={({ field, fieldState }) => (
          <FormDateInput
            label="Known Until"
            value={field.value}
            onChange={(date) => field.onChange(date ?? "")}
            error={fieldState.error?.message}
            disabled={disabled}
          />
        )}
      />

      <Controller
        name={`references.${index}.referenceLetter`}
        control={control}
        render={({ field, fieldState }) => (
          <InputWithLabel
            label="Reference Letter URL"
            inputProps={{
              ...field,
              value: field.value ?? "",
              onChange: (event) => field.onChange(event.target.value || null),
              type: "url",
              placeholder: "e.g. https://example.com/letter.pdf",
              autoComplete: "off",
              disabled,
            }}
            error={fieldState.error?.message}
          />
        )}
      />

      <FieldLegend variant="label" className="mt-2 mb-0">
        Address
      </FieldLegend>

      <AddressAutofillField<ContactExperienceInfo>
        prefix={`references.${index}`}
        disabled={disabled}
      />

      <Controller
        name={`references.${index}.label`}
        control={control}
        render={({ field, fieldState }) => (
          <InputWithLabel
            label="Label"
            inputProps={{
              ...field,
              placeholder: "e.g. Work",
              autoComplete: "off",
              disabled,
            }}
            error={fieldState.error?.message}
            required
          />
        )}
      />

      <Controller
        name={`references.${index}.addressLine1`}
        control={control}
        render={({ field, fieldState }) => (
          <InputWithLabel
            label="Address Line 1"
            inputProps={{
              ...field,
              value: field.value ?? "",
              onChange: (event) => field.onChange(event.target.value || null),
              placeholder: "e.g. 221B Baker Street",
              autoComplete: "off",
              disabled,
            }}
            error={fieldState.error?.message}
          />
        )}
      />

      <Controller
        name={`references.${index}.addressLine2`}
        control={control}
        render={({ field, fieldState }) => (
          <InputWithLabel
            label="Address Line 2"
            inputProps={{
              ...field,
              value: field.value ?? "",
              onChange: (event) => field.onChange(event.target.value || null),
              placeholder: "e.g. Apartment 4",
              autoComplete: "off",
              disabled,
            }}
            error={fieldState.error?.message}
          />
        )}
      />

      <Controller
        name={`references.${index}.city`}
        control={control}
        render={({ field, fieldState }) => (
          <InputWithLabel
            label="City"
            inputProps={{
              ...field,
              placeholder: "e.g. Austin",
              autoComplete: "off",
              disabled,
            }}
            error={fieldState.error?.message}
            required
          />
        )}
      />

      <Controller
        name={`references.${index}.state`}
        control={control}
        render={({ field, fieldState }) => (
          <InputWithLabel
            label="State"
            inputProps={{
              ...field,
              placeholder: "e.g. Texas",
              autoComplete: "off",
              disabled,
            }}
            error={fieldState.error?.message}
            required
          />
        )}
      />

      <Controller
        name={`references.${index}.country`}
        control={control}
        render={({ field, fieldState }) => (
          <InputWithLabel
            label="Country"
            inputProps={{
              ...field,
              placeholder: "e.g. United States",
              autoComplete: "off",
              disabled,
            }}
            error={fieldState.error?.message}
            required
          />
        )}
      />

      <Controller
        name={`references.${index}.zipCode`}
        control={control}
        render={({ field, fieldState }) => (
          <InputWithLabel
            label="Zip Code"
            inputProps={{
              ...field,
              placeholder: "e.g. 73301",
              autoComplete: "off",
              disabled,
            }}
            error={fieldState.error?.message}
            required
          />
        )}
      />
    </ContactFormEntry>
  );
}

export default function ContactExperienceStep({
  contactId,
  disabled,
}: ContactExperienceStepProps) {
  const { control } = useFormContext<ContactExperienceInfo>();

  const {
    fields: employmentFields,
    append: appendEmployment,
    remove: removeEmployment,
  } = useFieldArray({ control, name: "employmentHistories" });

  const {
    fields: referenceFields,
    append: appendReference,
    remove: removeReference,
  } = useFieldArray({ control, name: "references" });

  return (
    <div className="space-y-6">
      <ContactFormSection
        legend="Employment History"
        addLabel="Add Employment"
        emptyText="No employment history added yet."
        isEmpty={employmentFields.length === 0}
        disabled={disabled}
        onAdd={() =>
          appendEmployment(
            getContactEmploymentHistoryRowDefaultValues(contactId),
          )
        }
      >
        {employmentFields.map((employmentField, index) => (
          <EmploymentHistoryEntry
            key={employmentField.id}
            index={index}
            disabled={disabled}
            onRemove={() => removeEmployment(index)}
          />
        ))}
      </ContactFormSection>

      <Separator />

      <ContactFormSection
        legend="References"
        addLabel="Add Reference"
        emptyText="No references added yet."
        isEmpty={referenceFields.length === 0}
        disabled={disabled}
        onAdd={() =>
          appendReference(getContactReferenceRowDefaultValues(contactId))
        }
      >
        {referenceFields.map((referenceField, index) => (
          <ReferenceEntry
            key={referenceField.id}
            index={index}
            disabled={disabled}
            onRemove={() => removeReference(index)}
          />
        ))}
      </ContactFormSection>
    </div>
  );
}
