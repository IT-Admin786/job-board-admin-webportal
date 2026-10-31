import {
  Controller,
  useFieldArray,
  useFormContext,
  useWatch,
} from "react-hook-form";

import { Separator } from "@/components/ui/separator";

import { EDUCATION_LEVEL_OPTIONS } from "@/lib/constants/contact";
import {
  ContactEducationInfo,
  getContactCertificationRowDefaultValues,
  getContactEducationRowDefaultValues,
} from "@/lib/schemas/auth/contact";
import {
  FormDateInput,
  FormOptionSelect,
  FormSwitch,
  FormTextInput,
} from "./contact-form-fields";
import { ContactFormEntry, ContactFormSection } from "./contact-form-section";
import {
  CertificationAreaSelect,
  SchoolTypeSelect,
  toDefaultOption,
} from "./contact-master-data-selects";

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
      <FormOptionSelect
        control={control}
        name={`educations.${index}.educationLevel`}
        label="Education Level"
        options={EDUCATION_LEVEL_OPTIONS}
        placeholder="Select education level"
        required
      />

      <FormTextInput
        control={control}
        name={`educations.${index}.nameOfSchool`}
        label="Name of School"
        placeholder="e.g. University of Texas"
        disabled={disabled}
        required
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

      <FormTextInput
        control={control}
        name={`educations.${index}.degree`}
        label="Degree"
        placeholder="e.g. Bachelor of Science"
        disabled={disabled}
      />

      <FormTextInput
        control={control}
        name={`educations.${index}.gpa`}
        label="GPA"
        placeholder="e.g. 3.75"
        disabled={disabled}
      />

      <FormDateInput
        control={control}
        name={`educations.${index}.graduationDate`}
        label="Graduation Date"
        disabled={disabled}
      />

      <FormTextInput
        control={control}
        name={`educations.${index}.state`}
        label="State"
        placeholder="e.g. Texas"
        disabled={disabled}
      />

      <FormTextInput
        control={control}
        name={`educations.${index}.address`}
        label="Address"
        placeholder="e.g. Austin, TX"
        disabled={disabled}
      />

      <FormSwitch
        control={control}
        name={`educations.${index}.isCurrentlyPersuing`}
        label="Currently Pursuing"
        disabled={disabled}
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

      <FormTextInput
        control={control}
        name={`certifications.${index}.certificateId`}
        label="Certificate ID"
        placeholder="e.g. TX-123456"
        disabled={disabled}
      />

      <FormTextInput
        control={control}
        name={`certifications.${index}.address`}
        label="Issuing Address"
        placeholder="e.g. Austin, TX"
        disabled={disabled}
      />

      <FormDateInput
        control={control}
        name={`certifications.${index}.issueDate`}
        label="Issue Date"
        disabled={disabled}
      />

      <FormDateInput
        control={control}
        name={`certifications.${index}.expirationDate`}
        label="Expiration Date"
        disabled={disabled}
        notApplicable={Boolean(doesNotExpire)}
      />

      <FormSwitch
        control={control}
        name={`certifications.${index}.doesNotExpire`}
        label="Does Not Expire"
        disabled={disabled}
      />
    </ContactFormEntry>
  );
}

interface ContactEducationStepProps {
  contactId: string;
  disabled?: boolean;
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
