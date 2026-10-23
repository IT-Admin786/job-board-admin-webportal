import { useState } from "react";
import { Controller, useFormContext, useWatch } from "react-hook-form";

import { SelectWithLabel } from "@/components/common";
import { AvatarImageInput } from "@/components/common/avatar-image-input";
import { DatePicker } from "@/components/common/date-picker";
import InputWithLabel from "@/components/common/input-with-label";
import { SwitchInput } from "@/components/common/switch-input";
import { TextareaWithLabel } from "@/components/common/textarea-with-label";
import { Field, FieldError, FieldLabel, FieldSet } from "@/components/ui/field";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { RoleModal } from "@/app/(home)/auth/role/role-modal";

import { DateFormat, PATHS } from "@/lib/constants";
import { GENDER_OPTIONS } from "@/lib/constants/contact";
import { ApiContact, CreateUpdateContact } from "@/lib/schemas/auth/contact";
import { Gender } from "@/lib/types";
import { safeDateFormat } from "@/lib/utils";
import { useObjectUrl } from "@/hooks/use-object-url";
import { useRoles } from "@/hooks/use-roles";
import { useSchools } from "@/hooks/use-schools";

interface ContactDetailsStepProps {
  contact?: ApiContact;
  disabled?: boolean;
}

export default function ContactDetailsStep({
  contact,
  disabled,
}: ContactDetailsStepProps) {
  const {
    control,
    setValue,
    formState: { errors },
  } = useFormContext<CreateUpdateContact>();

  const profileFile = useWatch({ control, name: "profileFile" });
  const profilePreviewUrl = useObjectUrl(profileFile);

  const [isRoleModalOpen, setIsRoleModalOpen] = useState<boolean>(false);
  const {
    isLoading: isRolesLoading,
    isFetching: isFetchingRoles,
    onScroll: onRolesScroll,
    selectOptions: roleOptions,
    setSearch: setRoleSearch,
    handleSelectItem: handleRoleSelectItem,
    selectedOption: selectedRoleOption,
    refetch: refetchRoles,
  } = useRoles({ defaultRole: contact?.role });

  const {
    isLoading: isSchoolsLoading,
    isFetching: isFetchingSchools,
    onScroll: onSchoolsScroll,
    selectOptions: schoolOptions,
    setSearch: setSchoolSearch,
    handleSelectItem: handleSchoolSelectItem,
    selectedOption: selectedSchoolOption,
  } = useSchools({ defaultSchool: contact?.school ?? undefined });

  return (
    <div>
      <Controller
        name="deactivated"
        control={control}
        render={({ field, fieldState }) => (
          <SwitchInput
            className="flex justify-end"
            disabled={disabled}
            orientation="horizontal"
            startLabel="Inactive"
            endLabel="Active"
            error={fieldState.error?.message}
            checked={!field.value}
            onCheckedChange={(isActive) => field.onChange(!isActive)}
          />
        )}
      />

      <Controller
        name="profileUrl"
        control={control}
        render={({ field, fieldState }) => (
          <AvatarImageInput
            value={profilePreviewUrl ?? (field.value || undefined)}
            onChange={(profileUrl) => {
              field.onChange(profileUrl ?? "");
              setValue("profileFile", null, { shouldValidate: true });
            }}
            onFileChange={(file) =>
              setValue("profileFile", file, { shouldValidate: true })
            }
            error={errors.profileFile?.message ?? fieldState.error?.message}
            disabled={disabled}
            containerClassName="flex items-center"
          />
        )}
      />

      <FieldSet className="mt-4">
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
                disabled: disabled,
              }}
              containerClassName="sm:col-span-6 md:col-span-4 lg:col-span-4"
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
                disabled: disabled,
              }}
              required
              containerClassName="sm:col-span-6 md:col-span-4 lg:col-span-4"
              error={fieldState.error?.message}
            />
          )}
        />

        <Controller
          name="roleId"
          control={control}
          render={({ field, fieldState }) => (
            <>
              <SelectWithLabel
                containerClassName="sm:col-span-6 md:col-span-4 lg:col-span-4"
                label="Role"
                placeholder="e.g. Candidate"
                emptyText="No Roles Found"
                isLoading={isRolesLoading}
                isFetching={isFetchingRoles}
                comboboxListProps={{
                  onScroll: onRolesScroll,
                  className: "max-h-40",
                }}

                comboboxProps={{
                  items: roleOptions,
                  filteredItems: roleOptions,
                  onInputValueChange: setRoleSearch,
                  onValueChange: (option) => {
                    field.onChange(option?.value);
                    handleRoleSelectItem(option?.value);
                  },
                  value: selectedRoleOption,
                }}
                comboInputProps={{
                  showClear: false,
                }}
                loadingText="Loading roles..."
                error={fieldState.error?.message}
                onAddNew={() => setIsRoleModalOpen(true)}
                addNewLabel="Add New Role"
                required
              />
              <RoleModal
                isOpen={isRoleModalOpen}
                onClose={() => {
                  setIsRoleModalOpen(false);
                  refetchRoles();
                }}
              />
            </>
          )}
        />

        <Controller
          name="schoolId"
          control={control}
          render={({ field, fieldState }) => (
            <SelectWithLabel
              containerClassName="sm:col-span-6 md:col-span-4 lg:col-span-4"
              label="School"
              placeholder="e.g. Campbell Pre-School"
              emptyText="No School Found"
              isLoading={isSchoolsLoading}
              isFetching={isFetchingSchools}
              comboboxListProps={{
                onScroll: onSchoolsScroll,
                className: "max-h-40",
              }}
              comboboxProps={{
                items: schoolOptions,
                filteredItems: schoolOptions,
                onInputValueChange: setSchoolSearch,
                onValueChange: (option) => {
                  field.onChange(option?.value);
                  handleSchoolSelectItem(option?.value);
                },
                value: selectedSchoolOption,
              }}
              comboInputProps={{
                showClear: false,
              }}
              loadingText="Loading schools..."
              error={fieldState.error?.message}
              onAddNew={() =>
                window.open(PATHS.DISTRICT_AND_SCHOOL.SCHOOL_CREATE, "_blank")
              }
              addNewLabel="Add New School"
            />
          )}
        />

        <Controller
          name="gender"
          control={control}
          render={({ field, fieldState }) => (
            <Field className="sm:col-span-6 md:col-span-4 lg:col-span-4">
              <FieldLabel>Gender</FieldLabel>
              <div className="w-full space-y-1">
                <Select
                  value={field.value ?? ""}
                  onValueChange={(gender) => {
                    field.onChange(gender as Gender);
                  }}
                  disabled={disabled}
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
              fieldClassName="sm:col-span-6 md:col-span-4 lg:col-span-4"
              label="Date of Birth"
              selected={field.value ? new Date(field.value) : undefined}
              defaultMonth={field.value ? new Date(field.value) : undefined}
              onSelect={(date) => {
                field.onChange(
                  safeDateFormat(date, DateFormat.DATE_IN_Y_M_D, field.value),
                );
              }}
              error={fieldState.error?.message}
            />
          )}
        />

        <Controller
          name="linkedinUrl"
          control={control}
          render={({ field, fieldState }) => (
            <InputWithLabel
              label="LinkedinUrl"
              inputProps={{
                ...field,
                placeholder: "e.g. https://linkedin.com/in/example",
                autoComplete: "off",
                disabled: disabled,
              }}
              containerClassName="sm:col-span-6 md:col-span-4 lg:col-span-4"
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
                disabled: disabled,
              }}
              error={fieldState.error?.message}
            />
          )}
        />
      </FieldSet>
    </div>
  );
}
