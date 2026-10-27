import {
  Controller,
  useFieldArray,
  useFormContext,
  useWatch,
} from "react-hook-form";

import { AddressAutofillField } from "@/components/common/address-autofill-field";
import { SwitchInput } from "@/components/common/switch-input";
import { FieldLegend } from "@/components/ui/field";
import { Separator } from "@/components/ui/separator";

import {
  EMPLOYER_ADDRESS_AUTOFILL_FIELD_MAP,
  EMPLOYER_DETAIL_FIELDS,
  SUPERVISOR_DETAIL_FIELDS,
} from "@/lib/constants/contact";
import {
  ContactExperienceInfo,
  getContactEmploymentHistoryRowDefaultValues,
  getContactReferenceRowDefaultValues,
} from "@/lib/schemas/auth/contact";
import {
  FormDateInput,
  FormTextarea,
  FormTextInput,
} from "./contact-form-fields";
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

  const hasEmployerDetails = EMPLOYER_DETAIL_FIELDS.some(
    (name) => employment[name],
  );

  const hasSupervisorDetails = SUPERVISOR_DETAIL_FIELDS.some(
    (name) => employment[name],
  );

  const clearFields = (
    names: typeof EMPLOYER_DETAIL_FIELDS | typeof SUPERVISOR_DETAIL_FIELDS,
  ) => {
    const paths = names.map(
      (name) => `employmentHistories.${index}.${name}` as const,
    );

    paths.forEach((path) => setValue(path, null));
    clearErrors(paths);
  };

  const clearEmployerDetails = () => {
    clearFields(EMPLOYER_DETAIL_FIELDS);
    setValue(`employmentHistories.${index}.canContactEmployer`, true);
  };

  const clearSupervisorDetails = () => clearFields(SUPERVISOR_DETAIL_FIELDS);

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

      <FormTextInput
        control={control}
        name={`employmentHistories.${index}.schoolName`}
        label="School Name"
        placeholder="e.g. Campbell Pre-School"
        disabled={disabled}
        required
      />

      <FormTextInput
        control={control}
        name={`employmentHistories.${index}.title`}
        label="Title"
        placeholder="e.g. Special Education Teacher"
        disabled={disabled}
        required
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

      <FormTextarea
        control={control}
        name={`employmentHistories.${index}.reasonForLeaving`}
        label="Reason for Leaving"
        className="md:col-span-6 lg:col-span-6"
        placeholder="Why the contact left this role"
        disabled={disabled}
      />

      <FormTextarea
        control={control}
        name={`employmentHistories.${index}.description`}
        label="Description"
        className="md:col-span-6 lg:col-span-6"
        placeholder="Responsibilities and achievements"
        disabled={disabled}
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

        <FormTextInput
          control={control}
          name={`employmentHistories.${index}.employerName`}
          label="Employer Name"
          placeholder="e.g. Austin ISD"
          disabled={disabled}
        />

        <FormTextInput
          control={control}
          name={`employmentHistories.${index}.employerEmail`}
          label="Employer Email"
          type="email"
          placeholder="e.g. hr@school.com"
          disabled={disabled}
        />

        <FormTextInput
          control={control}
          name={`employmentHistories.${index}.employerMobile`}
          label="Employer Mobile"
          type="tel"
          placeholder="e.g. 8767876789"
          disabled={disabled}
        />

        <FormTextInput
          control={control}
          name={`employmentHistories.${index}.employerAddressLine1`}
          label="Address Line 1"
          placeholder="e.g. 1111 W 6th St"
          disabled={disabled}
        />

        <FormTextInput
          control={control}
          name={`employmentHistories.${index}.employerAddressLine2`}
          label="Address Line 2"
          placeholder="e.g. Suite 200"
          disabled={disabled}
        />

        <FormTextInput
          control={control}
          name={`employmentHistories.${index}.employerCity`}
          label="City"
          placeholder="e.g. Austin"
          disabled={disabled}
        />

        <FormTextInput
          control={control}
          name={`employmentHistories.${index}.employerState`}
          label="State"
          placeholder="e.g. Texas"
          disabled={disabled}
        />

        <FormTextInput
          control={control}
          name={`employmentHistories.${index}.employerZipcode`}
          label="Zip Code"
          placeholder="e.g. 73301"
          disabled={disabled}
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
        <FormTextInput
          control={control}
          name={`employmentHistories.${index}.supervisorName`}
          label="Supervisor Name"
          placeholder="e.g. Jane Smith"
          disabled={disabled}
        />

        <FormTextInput
          control={control}
          name={`employmentHistories.${index}.supervisorEmail`}
          label="Supervisor Email"
          type="email"
          placeholder="e.g. jane@school.com"
          disabled={disabled}
        />

        <FormTextInput
          control={control}
          name={`employmentHistories.${index}.supervisorMobile`}
          label="Supervisor Mobile"
          type="tel"
          placeholder="e.g. 8767876789"
          disabled={disabled}
        />
      </OptionalFieldGroup>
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
      <FormTextInput
        control={control}
        name={`references.${index}.firstName`}
        label="First Name"
        placeholder="e.g. Jane"
        disabled={disabled}
        required
      />

      <FormTextInput
        control={control}
        name={`references.${index}.lastName`}
        label="Last Name"
        placeholder="e.g. Smith"
        disabled={disabled}
        required
      />

      <FormTextInput
        control={control}
        name={`references.${index}.title`}
        label="Title"
        placeholder="e.g. Principal"
        disabled={disabled}
        required
      />

      <FormTextInput
        control={control}
        name={`references.${index}.relationship`}
        label="Relationship"
        placeholder="e.g. Former Manager"
        disabled={disabled}
        required
      />

      <FormTextInput
        control={control}
        name={`references.${index}.email`}
        label="Email"
        type="email"
        placeholder="e.g. jane@school.com"
        disabled={disabled}
        required
      />

      <FormTextInput
        control={control}
        name={`references.${index}.mobile`}
        label="Mobile"
        type="tel"
        placeholder="e.g. 8767876789"
        disabled={disabled}
        required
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

      <FormTextInput
        control={control}
        name={`references.${index}.referenceLetter`}
        label="Reference Letter URL"
        type="url"
        placeholder="e.g. https://example.com/letter.pdf"
        disabled={disabled}
      />

      <FieldLegend variant="label" className="mt-2 mb-0">
        Address
      </FieldLegend>

      <AddressAutofillField<ContactExperienceInfo>
        prefix={`references.${index}`}
        disabled={disabled}
      />

      <FormTextInput
        control={control}
        name={`references.${index}.label`}
        label="Label"
        placeholder="e.g. Work"
        disabled={disabled}
        required
      />

      <FormTextInput
        control={control}
        name={`references.${index}.addressLine1`}
        label="Address Line 1"
        placeholder="e.g. 221B Baker Street"
        disabled={disabled}
      />

      <FormTextInput
        control={control}
        name={`references.${index}.addressLine2`}
        label="Address Line 2"
        placeholder="e.g. Apartment 4"
        disabled={disabled}
      />

      <FormTextInput
        control={control}
        name={`references.${index}.city`}
        label="City"
        placeholder="e.g. Austin"
        disabled={disabled}
        required
      />

      <FormTextInput
        control={control}
        name={`references.${index}.state`}
        label="State"
        placeholder="e.g. Texas"
        disabled={disabled}
        required
      />

      <FormTextInput
        control={control}
        name={`references.${index}.country`}
        label="Country"
        placeholder="e.g. United States"
        disabled={disabled}
        required
      />

      <FormTextInput
        control={control}
        name={`references.${index}.zipCode`}
        label="Zip Code"
        placeholder="e.g. 73301"
        disabled={disabled}
        required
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
