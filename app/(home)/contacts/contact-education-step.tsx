import {
  Controller,
  useFieldArray,
  useFormContext,
  useWatch,
} from "react-hook-form";

import InputWithLabel from "@/components/common/input-with-label";
import { SwitchInput } from "@/components/common/switch-input";
import { Separator } from "@/components/ui/separator";

import { EDUCATION_LEVEL_OPTIONS } from "@/lib/constants/contact";
import {
  ContactEducationInfo,
  getContactCertificationRowDefaultValues,
  getContactEducationRowDefaultValues,
} from "@/lib/schemas/auth/contact";
import { EducationLevel } from "@/lib/types";
import { FormDateInput, FormOptionSelect } from "./contact-form-fields";
import { ContactFormEntry, ContactFormSection } from "./contact-form-section";
import {
  CertificationAreaSelect,
  SchoolTypeSelect,
  toDefaultOption,
} from "./contact-master-data-selects";

interface ContactEducationStepProps {
  contactId: string;
  disabled?: boolean;
}

interface ContactEducationEntryProps {
  index: number;
  disabled?: boolean;
  onRemove: () => void;
}

function EducationEntry({
  index,
  disabled,
  onRemove,
}: ContactEducationEntryProps) {
  const { control, setValue, getValues } =
    useFormContext<ContactEducationInfo>();
  const { typeOfSchoolId, typeOfSchool } = getValues(`educations.${index}`);

  return (
    <ContactFormEntry
      title={`Education ${index + 1}`}
      removeLabel={`Remove education ${index + 1}`}
      disabled={disabled}
      onRemove={onRemove}
    >
      <Controller
        name={`educations.${index}.educationLevel`}
        control={control}
        render={({ field, fieldState }) => (
          <FormOptionSelect
            label="Education Level"
            value={field.value}
            options={EDUCATION_LEVEL_OPTIONS}
            onChange={(level) => field.onChange(level as EducationLevel)}
            error={fieldState.error?.message}
            placeholder="Select education level"
            disabled={disabled}
            required
          />
        )}
      />

      <Controller
        name={`educations.${index}.nameOfSchool`}
        control={control}
        render={({ field, fieldState }) => (
          <InputWithLabel
            label="Name of School"
            inputProps={{
              ...field,
              placeholder: "e.g. University of Texas",
              autoComplete: "off",
              disabled,
            }}
            error={fieldState.error?.message}
            required
          />
        )}
      />

      <SchoolTypeSelect
        label="School Type"
        defaultOption={toDefaultOption(typeOfSchoolId, typeOfSchool)}
        onChange={(option) => {
          setValue(
            `educations.${index}.typeOfSchoolId`,
            option ? String(option.value) : null,
          );
          setValue(`educations.${index}.typeOfSchool`, option?.label ?? null);
        }}
      />

      <Controller
        name={`educations.${index}.degree`}
        control={control}
        render={({ field, fieldState }) => (
          <InputWithLabel
            label="Degree"
            inputProps={{
              ...field,
              value: field.value ?? "",
              onChange: (event) => field.onChange(event.target.value || null),
              placeholder: "e.g. Bachelor of Science",
              autoComplete: "off",
              disabled,
            }}
            error={fieldState.error?.message}
          />
        )}
      />

      <Controller
        name={`educations.${index}.gpa`}
        control={control}
        render={({ field, fieldState }) => (
          <InputWithLabel
            label="GPA"
            inputProps={{
              ...field,
              value: field.value ?? "",
              onChange: (event) => field.onChange(event.target.value || null),
              placeholder: "e.g. 3.75",
              autoComplete: "off",
              disabled,
            }}
            error={fieldState.error?.message}
          />
        )}
      />

      <Controller
        name={`educations.${index}.graduationDate`}
        control={control}
        render={({ field, fieldState }) => (
          <FormDateInput
            label="Graduation Date"
            value={field.value}
            onChange={field.onChange}
            error={fieldState.error?.message}
            disabled={disabled}
          />
        )}
      />

      <Controller
        name={`educations.${index}.state`}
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
        name={`educations.${index}.address`}
        control={control}
        render={({ field, fieldState }) => (
          <InputWithLabel
            label="Address"
            inputProps={{
              ...field,
              value: field.value ?? "",
              onChange: (event) => field.onChange(event.target.value || null),
              placeholder: "e.g. Austin, TX",
              autoComplete: "off",
              disabled,
            }}
            error={fieldState.error?.message}
          />
        )}
      />

      <Controller
        name={`educations.${index}.isCurrentlyPersuing`}
        control={control}
        render={({ field, fieldState }) => (
          <SwitchInput
            label="Currently Pursuing"
            checked={Boolean(field.value)}
            onCheckedChange={field.onChange}
            error={fieldState.error?.message}
            disabled={disabled}
          />
        )}
      />
    </ContactFormEntry>
  );
}

function CertificationEntry({
  index,
  disabled,
  onRemove,
}: ContactEducationEntryProps) {
  const { control, setValue, getValues } =
    useFormContext<ContactEducationInfo>();
  const { certificationAreaId, certificationArea } = getValues(
    `certifications.${index}`,
  );
  const doesNotExpire = useWatch({
    control,
    name: `certifications.${index}.doesNotExpire`,
  });

  return (
    <ContactFormEntry
      title={`Certification ${index + 1}`}
      removeLabel={`Remove certification ${index + 1}`}
      disabled={disabled}
      onRemove={onRemove}
    >
      <Controller
        name={`certifications.${index}.certificationAreaId`}
        control={control}
        render={({ field, fieldState }) => (
          <CertificationAreaSelect
            label="Certification Area"
            defaultOption={toDefaultOption(
              certificationAreaId,
              certificationArea,
            )}
            onChange={(option) => {
              field.onChange(option ? String(option.value) : "");
              setValue(
                `certifications.${index}.certificationArea`,
                option?.label ?? null,
              );
            }}
            error={fieldState.error?.message}
            required
          />
        )}
      />

      <Controller
        name={`certifications.${index}.certificateId`}
        control={control}
        render={({ field, fieldState }) => (
          <InputWithLabel
            label="Certificate ID"
            inputProps={{
              ...field,
              value: field.value ?? "",
              onChange: (event) => field.onChange(event.target.value || null),
              placeholder: "e.g. TX-123456",
              autoComplete: "off",
              disabled,
            }}
            error={fieldState.error?.message}
          />
        )}
      />

      <Controller
        name={`certifications.${index}.address`}
        control={control}
        render={({ field, fieldState }) => (
          <InputWithLabel
            label="Issuing Address"
            inputProps={{
              ...field,
              value: field.value ?? "",
              onChange: (event) => field.onChange(event.target.value || null),
              placeholder: "e.g. Austin, TX",
              autoComplete: "off",
              disabled,
            }}
            error={fieldState.error?.message}
          />
        )}
      />

      <Controller
        name={`certifications.${index}.issueDate`}
        control={control}
        render={({ field, fieldState }) => (
          <FormDateInput
            label="Issue Date"
            value={field.value}
            onChange={field.onChange}
            error={fieldState.error?.message}
            disabled={disabled}
          />
        )}
      />

      <Controller
        name={`certifications.${index}.expirationDate`}
        control={control}
        render={({ field, fieldState }) => (
          <FormDateInput
            label="Expiration Date"
            value={doesNotExpire ? null : field.value}
            onChange={field.onChange}
            error={fieldState.error?.message}
            disabled={disabled || Boolean(doesNotExpire)}
          />
        )}
      />

      <Controller
        name={`certifications.${index}.doesNotExpire`}
        control={control}
        render={({ field, fieldState }) => (
          <SwitchInput
            label="Does Not Expire"
            checked={Boolean(field.value)}
            onCheckedChange={field.onChange}
            error={fieldState.error?.message}
            disabled={disabled}
          />
        )}
      />
    </ContactFormEntry>
  );
}

export default function ContactEducationStep({
  contactId,
  disabled,
}: ContactEducationStepProps) {
  const { control } = useFormContext<ContactEducationInfo>();

  const {
    fields: educationFields,
    append: appendEducation,
    remove: removeEducation,
  } = useFieldArray({ control, name: "educations" });

  const {
    fields: certificationFields,
    append: appendCertification,
    remove: removeCertification,
  } = useFieldArray({ control, name: "certifications" });

  return (
    <div className="space-y-6">
      <ContactFormSection
        legend="Education"
        addLabel="Add Education"
        emptyText="No education added yet."
        isEmpty={educationFields.length === 0}
        disabled={disabled}
        onAdd={() =>
          appendEducation(getContactEducationRowDefaultValues(contactId))
        }
      >
        {educationFields.map((educationField, index) => (
          <EducationEntry
            key={educationField.id}
            index={index}
            disabled={disabled}
            onRemove={() => removeEducation(index)}
          />
        ))}
      </ContactFormSection>

      <Separator />

      <ContactFormSection
        legend="Certifications"
        addLabel="Add Certification"
        emptyText="No certifications added yet."
        isEmpty={certificationFields.length === 0}
        disabled={disabled}
        onAdd={() =>
          appendCertification(
            getContactCertificationRowDefaultValues(contactId),
          )
        }
      >
        {certificationFields.map((certificationField, index) => (
          <CertificationEntry
            key={certificationField.id}
            index={index}
            disabled={disabled}
            onRemove={() => removeCertification(index)}
          />
        ))}
      </ContactFormSection>
    </div>
  );
}
