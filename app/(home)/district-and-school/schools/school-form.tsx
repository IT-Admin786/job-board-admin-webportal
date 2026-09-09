"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";

import InputWithLabel from "@/components/common/input-with-label";
import { PageHeading } from "@/components/common/page-heading";
import { SelectWithLabel } from "@/components/common/select-with-label";
import { TextareaWithLabel } from "@/components/common/textarea-with-label";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Field, FieldLabel, FieldSet } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

import { getAddresses } from "@/lib/api/district-and-school/address";
import { getDistricts } from "@/lib/api/district-and-school/districts";
import {
  createSchool,
  updateSchool,
} from "@/lib/api/district-and-school/school";
import { PATHS } from "@/lib/constants";
import {
  ApiSchool,
  schoolDefaultValues,
  SchoolFormValues,
  schoolSchema,
} from "@/lib/schemas/district-and-school/school/school-schema";
import { getApiMessage, slugify } from "@/lib/utils";

interface SchoolFormProps {
  defaultValues?: ApiSchool;
}

export function SchoolForm({ defaultValues }: SchoolFormProps) {
  const isEdit = defaultValues !== undefined;
  const operation = isEdit ? "Update" : "Create";
  const router = useRouter();

  const {
    handleSubmit,
    reset,
    control,
    setValue,
    formState: { isSubmitting },
  } = useForm<SchoolFormValues>({
    resolver: zodResolver(schoolSchema),
    defaultValues: schoolDefaultValues,
    mode: "onSubmit",
    reValidateMode: "onSubmit",
  });

  const nameValue = useWatch({ name: "name", control });

  function setSlugFromName() {
    if (nameValue && nameValue.length > 0) {
      setValue("slug", slugify(nameValue) ?? "", { shouldValidate: true });
    }
  }

  const { mutateAsync: createSchoolMutation } = useMutation({
    mutationFn: createSchool,
  });

  const { mutateAsync: updateSchoolMutation } = useMutation({
    mutationFn: updateSchool,
  });

  const onSubmit = async (payload: SchoolFormValues) => {
    const response = isEdit
      ? await updateSchoolMutation({
          schoolId: defaultValues.schoolId,
          school: payload,
        })
      : await createSchoolMutation(payload);

    if (!response.success) {
      toast.error(getApiMessage(response));
      return;
    }
    toast.success(getApiMessage(response));
    router.push(PATHS.DISTRICT_AND_SCHOOL.SCHOOLS);
  };

  useEffect(() => {
    if (isEdit) {
      reset({
        ...defaultValues,
      });
    }
  }, [defaultValues, isEdit, reset]);

  const { data: districts = [], isLoading: isLoadingDistricts } = useQuery({
    queryKey: ["districts"],
    queryFn: async () => {
      const response = await getDistricts({});
      return response.data ?? [];
    },
  });

  const { data: addresses = [], isLoading: isLoadingAddresses } = useQuery({
    queryKey: ["addresses"],
    queryFn: async () => {
      const response = await getAddresses({});
      return response.data ?? [];
    },
  });

  const selectedDistrictId = useWatch({ control, name: "districtId" });
  const selectedAddressId = useWatch({ control, name: "addressId" });

  const selectedDistrict = districts.find(
    (district) => district.districtId === selectedDistrictId,
  );
  const selectedDistrictOption = selectedDistrict
    ? { value: selectedDistrict.districtId, label: selectedDistrict.name }
    : null;

  const selectedAddress = addresses.find(
    (address) => address.addressId === selectedAddressId,
  );
  const selectedAddressOption = selectedAddress
    ? { value: selectedAddress.addressId, label: selectedAddress.addressLine1 }
    : null;

  return (
    <div className="space-y-4">
      <div>
        <PageHeading>{operation} School</PageHeading>
        <div className="text-muted-foreground">
          {operation} {!isEdit ? "a new" : ""} school here.
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        <Card className="w-6/10 mx-auto">
          <CardContent className="space-y-6">
            <FieldSet>
              <Controller
                name="name"
                control={control}
                render={({ field, fieldState }) => (
                  <InputWithLabel
                    label="Name"
                    inputProps={{
                      ...field,
                      autoComplete: "off",
                      placeholder: "Enter school name",
                      disabled: isSubmitting,
                    }}
                    required
                    containerClassName="md:col-span-4"
                    error={fieldState.error?.message}
                  />
                )}
              />
              <Controller
                name="slug"
                control={control}
                render={({ field, fieldState }) => (
                  <Field className="md:col-span-4">
                    <div className="flex items-center justify-between w-full gap-2">
                      <FieldLabel required className="whitespace-nowrap">
                        Slug
                      </FieldLabel>
                      <Button
                        type="button"
                        size="xs"
                        className="max-w-max"
                        variant="outline"
                        disabled={isSubmitting}
                        onClick={setSlugFromName}
                      >
                        Copy from name
                      </Button>
                    </div>
                    <div>
                      <Input
                        className="border-input bg-transparent p-4 focus-visible:ring-2 focus-visible:ring-ring focus-visible:border-primary w-full"
                        error={fieldState.error?.message}
                        errorClassName="mt-1"
                        placeholder="Enter school slug"
                        aria-invalid={Boolean(fieldState.error?.message)}
                        disabled={isSubmitting}
                        {...field}
                      />
                    </div>
                  </Field>
                )}
              />
              <Controller
                name="districtId"
                control={control}
                render={({ field, fieldState }) => (
                  <SelectWithLabel
                    label="District"
                    required
                    containerClassName="md:col-span-4"
                    error={fieldState.error?.message}
                    comboboxProps={{
                      value: selectedDistrictOption,
                      onValueChange: (option) => {
                        field.onChange(option ? String(option.value) : "");
                      },
                      items: districts.map((d) => ({
                        value: d.districtId,
                        label: d.name,
                      })),
                    }}
                    isLoading={isLoadingDistricts}
                    placeholder="Select district"
                  />
                )}
              />
              <Controller
                name="addressId"
                control={control}
                render={({ field, fieldState }) => (
                  <SelectWithLabel
                    label="Address"
                    required
                    containerClassName="md:col-span-4"
                    error={fieldState.error?.message}
                    comboboxProps={{
                      value: selectedAddressOption,
                      onValueChange: (option) => {
                        field.onChange(option ? String(option.value) : "");
                      },
                      items: addresses.map((a) => ({
                        value: a.addressId,
                        label: a.addressLine1,
                      })),
                    }}
                    isLoading={isLoadingAddresses}
                    placeholder="Select address"
                  />
                )}
              />
              <Controller
                name="website"
                control={control}
                render={({ field, fieldState }) => (
                  <InputWithLabel
                    label="Website"
                    inputProps={{
                      ...field,
                      value: field.value ?? "",
                      autoComplete: "off",
                      placeholder: "Enter website URL",
                      disabled: isSubmitting,
                    }}
                    containerClassName="md:col-span-4"
                    error={fieldState.error?.message}
                  />
                )}
              />
              <Controller
                name="logoUrl"
                control={control}
                render={({ field, fieldState }) => (
                  <InputWithLabel
                    label="Logo URL"
                    inputProps={{
                      ...field,
                      value: field.value ?? "",
                      autoComplete: "off",
                      placeholder: "Enter logo URL",
                      disabled: isSubmitting,
                    }}
                    containerClassName="md:col-span-4"
                    error={fieldState.error?.message}
                  />
                )}
              />
              <Controller
                name="contactMobile"
                control={control}
                render={({ field, fieldState }) => (
                  <InputWithLabel
                    label="Contact Mobile"
                    inputProps={{
                      ...field,
                      value: field.value ?? "",
                      autoComplete: "off",
                      placeholder: "Enter contact mobile",
                      disabled: isSubmitting,
                    }}
                    containerClassName="md:col-span-4"
                    error={fieldState.error?.message}
                  />
                )}
              />
              <Controller
                name="description"
                control={control}
                render={({ field, fieldState }) => (
                  <TextareaWithLabel
                    label="Description"
                    textareaProps={{
                      ...field,
                      value: field.value ?? "",
                      autoComplete: "off",
                      placeholder: "Enter description",
                      disabled: isSubmitting,
                    }}
                    className="md:col-span-12 lg:col-span-12"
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
                onClick={() => router.push(PATHS.DISTRICT_AND_SCHOOL.SCHOOLS)}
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
