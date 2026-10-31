import { useFieldArray, useFormContext } from "react-hook-form";

import { Separator } from "@/components/ui/separator";

import {
  ContactExperienceInfo,
  getContactEmploymentHistoryRowDefaultValues,
  getContactReferenceRowDefaultValues,
} from "@/lib/schemas/auth/contact";
import {
  EmploymentHistoryEntry,
  ReferenceEntry,
} from "./contact-experience-step-sections";
import { ContactFormSection } from "./contact-form-section";

interface ContactExperienceStepProps {
  contactId: string;
  disabled?: boolean;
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
