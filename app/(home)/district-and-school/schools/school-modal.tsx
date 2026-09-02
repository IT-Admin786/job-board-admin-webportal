"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";

import InputWithLabel from "@/components/common/input-with-label";
import { Modal } from "@/components/common/modal";
import { ModalHeader } from "@/components/common/modal-header";
import { SelectWithLabel } from "@/components/common/select-with-label";
import { TextareaWithLabel } from "@/components/common/textarea-with-label";
import { Button } from "@/components/ui/button";
import { DialogFooter } from "@/components/ui/dialog";

import { getAddresses } from "@/lib/api/district-and-school/address/address";
import { getDistricts } from "@/lib/api/district-and-school/districts/districts";
import {
  createSchool,
  updateSchool,
} from "@/lib/api/district-and-school/school";
import {
  School,
  schoolDefaultValues,
  SchoolFormValues,
  schoolSchema,
} from "@/lib/schemas/district-and-school/school/school-schema";
import { ModalPropsWithoutChildren } from "@/lib/types";
import { getApiMessage } from "@/lib/utils";

type SchoolModalProps = ModalPropsWithoutChildren & {
  defaultValues?: School;
};

const SchoolModal = ({ defaultValues, ...props }: SchoolModalProps) => {
  const isEdit = defaultValues !== undefined;
  const operation = isEdit ? "Update" : "Add";
  const router = useRouter();

  const {
    handleSubmit,
    reset,
    control,
    formState: { isSubmitting },
  } = useForm<SchoolFormValues>({
    resolver: zodResolver(schoolSchema),
    defaultValues: schoolDefaultValues,
    mode: "onSubmit",
    reValidateMode: "onSubmit",
  });

  const { mutateAsync: createSchoolMutation } = useMutation({
    mutationFn: createSchool,
  });

  const { mutateAsync: updateSchoolMutation } = useMutation({
    mutationFn: updateSchool,
  });

  const handleClose = () => {
    reset(schoolDefaultValues);
    props.onClose();
  };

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
    handleClose();
    router.refresh();
    toast.success(getApiMessage(response));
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
    enabled: props.isOpen,
  });

  const { data: addresses = [], isLoading: isLoadingAddresses } = useQuery({
    queryKey: ["addresses"],
    queryFn: async () => {
      const response = await getAddresses({});
      return response.data ?? [];
    },
    enabled: props.isOpen,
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
    <Modal {...props} onClose={handleClose} isDissmissable={!isSubmitting}>
      <ModalHeader
        title={`${operation} School`}
        subtitle={`${operation} ${!isEdit ? "new" : ""} school here. Click save when you're done.`}
      />
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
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
              orientation="horizontal"
              error={fieldState.error?.message}
            />
          )}
        />
        <Controller
          name="slug"
          control={control}
          render={({ field, fieldState }) => (
            <InputWithLabel
              label="Slug"
              inputProps={{
                ...field,
                autoComplete: "off",
                placeholder: "Enter school slug",
                disabled: isSubmitting,
              }}
              required
              orientation="horizontal"
              error={fieldState.error?.message}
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
                autoComplete: "off",
                placeholder: "Enter website URL",
                disabled: isSubmitting,
              }}
              required
              orientation="horizontal"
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
                autoComplete: "off",
                placeholder: "Enter logo URL",
                disabled: isSubmitting,
              }}
              required
              orientation="horizontal"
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
                autoComplete: "off",
                placeholder: "Enter contact mobile",
                disabled: isSubmitting,
              }}
              required
              orientation="horizontal"
              error={fieldState.error?.message}
            />
          )}
        />
        <Controller
          name="districtId"
          control={control}
          render={({ field, fieldState }) => (
            <SelectWithLabel
              label="District"
              required
              orientation="horizontal"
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
              orientation="horizontal"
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
          name="description"
          control={control}
          render={({ field, fieldState }) => (
            <TextareaWithLabel
              label="Description"
              textareaProps={{
                ...field,
                placeholder: "Enter description",
                disabled: isSubmitting,
              }}
              required
              orientation="vertical"
              error={fieldState.error?.message}
            />
          )}
        />
        <DialogFooter>
          <Button type="submit" variant="default" loading={isSubmitting}>
            {isSubmitting ? "Saving..." : "Save & Publish"}
          </Button>
        </DialogFooter>
      </form>
    </Modal>
  );
};

export { SchoolModal };
