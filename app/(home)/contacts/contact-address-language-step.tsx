import { Controller, useFieldArray, useFormContext } from "react-hook-form";

import { AddressAutofillField } from "@/components/common/address-autofill-field";
import InputWithLabel from "@/components/common/input-with-label";
import { Separator } from "@/components/ui/separator";

import { LANGUAGE_ABILITY_OPTIONS } from "@/lib/constants/contact";
import {
  ContactAddressLanguageInfo,
  getContactAddressRowDefaultValues,
  getContactLanguageRowDefaultValues,
} from "@/lib/schemas/auth/contact";
import { LanguageAbility } from "@/lib/types";
import { FormOptionSelect } from "./contact-form-fields";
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

      <Controller
        name={`addresses.${index}.label`}
        control={control}
        render={({ field, fieldState }) => (
          <InputWithLabel
            label="Label"
            inputProps={{
              ...field,
              placeholder: "e.g. Home",
              autoComplete: "off",
              disabled,
            }}
            error={fieldState.error?.message}
            required
          />
        )}
      />

      <Controller
        name={`addresses.${index}.addressLine1`}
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
        name={`addresses.${index}.addressLine2`}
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
        name={`addresses.${index}.city`}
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
        name={`addresses.${index}.state`}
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
        name={`addresses.${index}.country`}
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
        name={`addresses.${index}.zipCode`}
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
