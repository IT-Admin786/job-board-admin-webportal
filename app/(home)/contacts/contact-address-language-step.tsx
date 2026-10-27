import { Controller, useFieldArray, useFormContext } from "react-hook-form";

import { AddressAutofillField } from "@/components/common/address-autofill-field";
import { Separator } from "@/components/ui/separator";

import { LANGUAGE_ABILITY_OPTIONS } from "@/lib/constants/contact";
import {
  ContactAddressLanguageInfo,
  getContactAddressRowDefaultValues,
  getContactLanguageRowDefaultValues,
} from "@/lib/schemas/auth/contact";
import { LanguageAbility } from "@/lib/types";
import { FormOptionSelect, FormTextInput } from "./contact-form-fields";
import { ContactFormEntry, ContactFormSection } from "./contact-form-section";
import { LanguageSelect, toDefaultOption } from "./contact-master-data-selects";

interface ContactAddressLanguageStepProps {
  contactId: string;
  disabled?: boolean;
}

interface ContactAddressLanguageEntryProps {
  index: number;
  disabled?: boolean;
  onRemove: () => void;
}

function AddressEntry({
  index,
  disabled,
  onRemove,
}: ContactAddressLanguageEntryProps) {
  const { control } = useFormContext<ContactAddressLanguageInfo>();

  return (
    <ContactFormEntry
      title={`Address ${index + 1}`}
      removeLabel={`Remove address ${index + 1}`}
      disabled={disabled}
      onRemove={onRemove}
    >
      <AddressAutofillField<ContactAddressLanguageInfo>
        prefix={`addresses.${index}`}
        disabled={disabled}
      />

      <FormTextInput
        control={control}
        name={`addresses.${index}.label`}
        label="Label"
        placeholder="e.g. Home"
        disabled={disabled}
        required
      />

      <FormTextInput
        control={control}
        name={`addresses.${index}.addressLine1`}
        label="Address Line 1"
        placeholder="e.g. 221B Baker Street"
        disabled={disabled}
      />

      <FormTextInput
        control={control}
        name={`addresses.${index}.addressLine2`}
        label="Address Line 2"
        placeholder="e.g. Apartment 4"
        disabled={disabled}
      />

      <FormTextInput
        control={control}
        name={`addresses.${index}.city`}
        label="City"
        placeholder="e.g. Austin"
        disabled={disabled}
        required
      />

      <FormTextInput
        control={control}
        name={`addresses.${index}.state`}
        label="State"
        placeholder="e.g. Texas"
        disabled={disabled}
        required
      />

      <FormTextInput
        control={control}
        name={`addresses.${index}.country`}
        label="Country"
        placeholder="e.g. United States"
        disabled={disabled}
        required
      />

      <FormTextInput
        control={control}
        name={`addresses.${index}.zipCode`}
        label="Zip Code"
        placeholder="e.g. 73301"
        disabled={disabled}
        required
      />
    </ContactFormEntry>
  );
}

function LanguageEntry({
  index,
  disabled,
  onRemove,
}: ContactAddressLanguageEntryProps) {
  const { control, setValue, getValues } =
    useFormContext<ContactAddressLanguageInfo>();
  const { languageId, languageName } = getValues(`languages.${index}`);

  return (
    <ContactFormEntry
      title={`Language ${index + 1}`}
      removeLabel={`Remove language ${index + 1}`}
      disabled={disabled}
      onRemove={onRemove}
    >
      <Controller
        name={`languages.${index}.languageId`}
        control={control}
        render={({ field, fieldState }) => (
          <LanguageSelect
            label="Language"
            containerClassName="md:col-span-6 lg:col-span-3"
            defaultOption={toDefaultOption(languageId, languageName)}
            onChange={(option) => {
              field.onChange(option ? String(option.value) : "");
              setValue(
                `languages.${index}.languageName`,
                option?.label ?? null,
              );
            }}
            error={fieldState.error?.message}
            required
          />
        )}
      />

      <Controller
        name={`languages.${index}.speakingAbility`}
        control={control}
        render={({ field, fieldState }) => (
          <FormOptionSelect
            label="Speaking"
            containerClassName="md:col-span-6 lg:col-span-3"
            value={field.value}
            options={LANGUAGE_ABILITY_OPTIONS}
            onChange={(ability) => field.onChange(ability as LanguageAbility)}
            error={fieldState.error?.message}
            disabled={disabled}
          />
        )}
      />

      <Controller
        name={`languages.${index}.readingAbility`}
        control={control}
        render={({ field, fieldState }) => (
          <FormOptionSelect
            label="Reading"
            containerClassName="md:col-span-6 lg:col-span-3"
            value={field.value}
            options={LANGUAGE_ABILITY_OPTIONS}
            onChange={(ability) => field.onChange(ability as LanguageAbility)}
            error={fieldState.error?.message}
            disabled={disabled}
          />
        )}
      />

      <Controller
        name={`languages.${index}.writingAbility`}
        control={control}
        render={({ field, fieldState }) => (
          <FormOptionSelect
            label="Writing"
            containerClassName="md:col-span-6 lg:col-span-3"
            value={field.value}
            options={LANGUAGE_ABILITY_OPTIONS}
            onChange={(ability) => field.onChange(ability as LanguageAbility)}
            error={fieldState.error?.message}
            disabled={disabled}
          />
        )}
      />
    </ContactFormEntry>
  );
}

export default function ContactAddressLanguageStep({
  contactId,
  disabled,
}: ContactAddressLanguageStepProps) {
  const { control } = useFormContext<ContactAddressLanguageInfo>();

  const {
    fields: addressFields,
    append: appendAddress,
    remove: removeAddress,
  } = useFieldArray({ control, name: "addresses" });

  const {
    fields: languageFields,
    append: appendLanguage,
    remove: removeLanguage,
  } = useFieldArray({ control, name: "languages" });

  return (
    <div className="space-y-6">
      <ContactFormSection
        legend="Addresses"
        addLabel="Add Address"
        emptyText="No addresses added yet."
        isEmpty={addressFields.length === 0}
        disabled={disabled}
        onAdd={() =>
          appendAddress(getContactAddressRowDefaultValues(contactId))
        }
      >
        {addressFields.map((addressField, index) => (
          <AddressEntry
            key={addressField.id}
            index={index}
            disabled={disabled}
            onRemove={() => removeAddress(index)}
          />
        ))}
      </ContactFormSection>

      <Separator />

      <ContactFormSection
        legend="Languages"
        addLabel="Add Language"
        emptyText="No languages added yet."
        isEmpty={languageFields.length === 0}
        disabled={disabled}
        onAdd={() =>
          appendLanguage(getContactLanguageRowDefaultValues(contactId))
        }
      >
        {languageFields.map((languageField, index) => (
          <LanguageEntry
            key={languageField.id}
            index={index}
            disabled={disabled}
            onRemove={() => removeLanguage(index)}
          />
        ))}
      </ContactFormSection>
    </div>
  );
}
