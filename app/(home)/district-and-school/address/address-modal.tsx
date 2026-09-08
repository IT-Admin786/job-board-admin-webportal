"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

import InputWithLabel from "@/components/common/input-with-label";
import { Modal } from "@/components/common/modal";
import { ModalHeader } from "@/components/common/modal-header";
import { Button } from "@/components/ui/button";
import { DialogFooter } from "@/components/ui/dialog";

import {
  createAddress,
  updateAddress,
} from "@/lib/api/district-and-school/address";
import {
  Address,
  addressDefaultValues,
  AddressFormInput,
  AddressFormValues,
  addressSchema,
} from "@/lib/schemas/district-and-school/address/address-schema";
import { ModalPropsWithoutChildren } from "@/lib/types";
import { getApiMessage } from "@/lib/utils";

type AddressModalProps = ModalPropsWithoutChildren & {
  defaultValues?: Address;
  onCreated?: (address: Address) => void;
};

const AddressModal = ({
  defaultValues,
  onCreated,
  ...props
}: AddressModalProps) => {
  const isEdit = defaultValues !== undefined;
  const operation = isEdit ? "Update" : "Add";
  const router = useRouter();

  const {
    handleSubmit,
    reset,
    control,
    formState: { isSubmitting },
  } = useForm<AddressFormInput, unknown, AddressFormValues>({
    resolver: zodResolver(addressSchema),
    defaultValues: addressDefaultValues,
  });

  const { mutateAsync: createAddressMutation } = useMutation({
    mutationFn: createAddress,
  });

  const { mutateAsync: updateAddressMutation } = useMutation({
    mutationFn: updateAddress,
  });

  const handleClose = () => {
    reset(addressDefaultValues);
    props.onClose();
  };

  const onSubmit = async (payload: AddressFormValues) => {
    if (isEdit) {
      const response = await updateAddressMutation({
        addressId: defaultValues.addressId,
        address: payload,
      });

      if (!response.success) {
        toast.error(getApiMessage(response));
        return;
      }
      handleClose();
      router.refresh();
      toast.success(getApiMessage(response));
      return;
    }

    const response = await createAddressMutation(payload);

    if (!response.success) {
      toast.error(getApiMessage(response));
      return;
    }
    if (response.data) {
      onCreated?.(response.data);
    }
    handleClose();
    router.refresh();
    toast.success(getApiMessage(response));
  };

  useEffect(() => {
    if (isEdit) {
      const [longitude, latitude] = defaultValues.location.coordinates;

      reset({
        ...defaultValues,
        addressLine2: defaultValues.addressLine2 ?? "",
        latitude,
        longitude,
      });
    }
  }, [defaultValues, isEdit, reset]);

  return (
    <Modal {...props} onClose={handleClose} isDissmissable={!isSubmitting}>
      <ModalHeader
        title={`${operation} Address`}
        subtitle={`${operation} ${!isEdit ? "new" : ""} address here. Click save when you're done.`}
      />
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <Controller
          name="addressLine1"
          control={control}
          render={({ field, fieldState }) => (
            <InputWithLabel
              label="Address Line 1"
              inputProps={{
                ...field,
                autoComplete: "off",
                placeholder: "Enter address line 1",
                disabled: isSubmitting,
              }}
              required
              orientation="horizontal"
              error={fieldState.error?.message}
            />
          )}
        />
        <Controller
          name="addressLine2"
          control={control}
          render={({ field, fieldState }) => (
            <InputWithLabel
              label="Address Line 2"
              inputProps={{
                ...field,
                autoComplete: "off",
                placeholder: "Enter address line 2",
                disabled: isSubmitting,
              }}
              orientation="horizontal"
              error={fieldState.error?.message}
            />
          )}
        />
        <Controller
          name="country"
          control={control}
          render={({ field, fieldState }) => (
            <InputWithLabel
              label="Country"
              inputProps={{
                ...field,
                autoComplete: "off",
                placeholder: "Enter country",
                disabled: isSubmitting,
              }}
              required
              orientation="horizontal"
              error={fieldState.error?.message}
            />
          )}
        />
        <Controller
          name="countryCode"
          control={control}
          render={({ field, fieldState }) => (
            <InputWithLabel
              label="Country Code"
              inputProps={{
                ...field,
                autoComplete: "off",
                placeholder: "Enter country code",
                disabled: isSubmitting,
              }}
              required
              orientation="horizontal"
              error={fieldState.error?.message}
            />
          )}
        />
        <Controller
          name="state"
          control={control}
          render={({ field, fieldState }) => (
            <InputWithLabel
              label="State"
              inputProps={{
                ...field,
                autoComplete: "off",
                placeholder: "Enter state",
                disabled: isSubmitting,
              }}
              required
              orientation="horizontal"
              error={fieldState.error?.message}
            />
          )}
        />
        <Controller
          name="stateCode"
          control={control}
          render={({ field, fieldState }) => (
            <InputWithLabel
              label="State Code"
              inputProps={{
                ...field,
                autoComplete: "off",
                placeholder: "Enter state code",
                disabled: isSubmitting,
              }}
              required
              orientation="horizontal"
              error={fieldState.error?.message}
            />
          )}
        />
        <Controller
          name="city"
          control={control}
          render={({ field, fieldState }) => (
            <InputWithLabel
              label="City"
              inputProps={{
                ...field,
                autoComplete: "off",
                placeholder: "Enter city",
                disabled: isSubmitting,
              }}
              required
              orientation="horizontal"
              error={fieldState.error?.message}
            />
          )}
        />
        <Controller
          name="zipCode"
          control={control}
          render={({ field, fieldState }) => (
            <InputWithLabel
              label="Zip Code"
              inputProps={{
                ...field,
                autoComplete: "off",
                placeholder: "Enter zip code",
                disabled: isSubmitting,
              }}
              required
              orientation="horizontal"
              error={fieldState.error?.message}
            />
          )}
        />
        <Controller
          name="latitude"
          control={control}
          render={({ field, fieldState }) => (
            <InputWithLabel
              label="Latitude"
              inputProps={{
                ...field,
                value: field.value as string | number,
                autoComplete: "off",
                placeholder: "Enter latitude",
                disabled: isSubmitting,
              }}
              required
              orientation="horizontal"
              error={fieldState.error?.message}
            />
          )}
        />
        <Controller
          name="longitude"
          control={control}
          render={({ field, fieldState }) => (
            <InputWithLabel
              label="Longitude"
              inputProps={{
                ...field,
                value: field.value as string | number,
                autoComplete: "off",
                placeholder: "Enter longitude",
                disabled: isSubmitting,
              }}
              required
              orientation="horizontal"
              error={fieldState.error?.message}
            />
          )}
        />
        <DialogFooter>
          <Button type="submit" variant="default" loading={isSubmitting}>
            {isSubmitting ? "Saving..." : "Save"}
          </Button>
        </DialogFooter>
      </form>
    </Modal>
  );
};

export { AddressModal };
