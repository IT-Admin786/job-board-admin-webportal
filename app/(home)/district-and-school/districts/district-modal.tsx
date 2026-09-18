"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { keepPreviousData, useMutation, useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";

import InputWithLabel from "@/components/common/input-with-label";
import { Modal } from "@/components/common/modal";
import { ModalHeader } from "@/components/common/modal-header";
import { SelectWithLabel } from "@/components/common/select-with-label";
import { Button } from "@/components/ui/button";
import { DialogFooter } from "@/components/ui/dialog";
import { AddressModal } from "@/app/(home)/district-and-school/address/address-modal";

import { getAddresses } from "@/lib/api/district-and-school/address/address";
import {
  createDistrict,
  updateDistrict,
} from "@/lib/api/district-and-school/districts";
import {
  District,
  districtDefaultValues,
  DistrictFormValues,
  districtSchema,
} from "@/lib/schemas/district-and-school/district/district-schema";
import { ModalPropsWithoutChildren } from "@/lib/types";
import { getApiMessage } from "@/lib/utils";
import { useDebounce } from "@/hooks/use-debounce";

type DistrictModalProps = ModalPropsWithoutChildren & {
  defaultValues?: District;
};

const DistrictModal = ({ defaultValues, ...props }: DistrictModalProps) => {
  const isEdit = defaultValues !== undefined;
  const operation = isEdit ? "Update" : "Add";
  const router = useRouter();

  const {
    handleSubmit,
    reset,
    control,
    setValue,
    formState: { isSubmitting },
  } = useForm<DistrictFormValues>({
    resolver: zodResolver(districtSchema),
    defaultValues: districtDefaultValues,
    mode: "onSubmit",
    reValidateMode: "onSubmit",
  });

  const { mutateAsync: createDistrictMutation } = useMutation({
    mutationFn: createDistrict,
  });

  const { mutateAsync: updateDistrictMutation } = useMutation({
    mutationFn: updateDistrict,
  });

  const [addressSearch, setAddressSearch] = useState("");
  const [isAddressModalOpen, setIsAddressModalOpen] = useState(false);

  const handleClose = () => {
    reset(districtDefaultValues);
    setAddressSearch("");
    props.onClose();
  };

  const onSubmit = async (payload: DistrictFormValues) => {
    const response = isEdit
      ? await updateDistrictMutation({
          districtId: defaultValues.districtId ?? "",
          district: payload,
        })
      : await createDistrictMutation(payload);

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

  const debouncedAddressSearch = useDebounce({
    value: addressSearch,
    delay: 500,
  });
  const {
    data: addresses = [],
    isLoading: isLoadingAddresses,
    isFetching: isFetchingAddresses,
    refetch: refetchAddresses,
  } = useQuery({
    queryKey: ["addresses", debouncedAddressSearch],
    queryFn: async () => {
      const response = await getAddresses({ search: debouncedAddressSearch });
      return response.data ?? [];
    },
    enabled: props.isOpen,
    placeholderData: keepPreviousData,
  });
  const addressOptions = useMemo(
    () =>
      addresses.map((a) => ({
        value: a.addressId,
        label: a.addressLine1,
      })),
    [addresses],
  );
  const selectedAddressId = useWatch({ control, name: "addressId" });

  const selectedAddress = addresses.find(
    (address) => address.addressId === selectedAddressId,
  );
  const selectedAddressOption = useMemo(
    () =>
      selectedAddress
        ? {
            value: selectedAddress.addressId,
            label: selectedAddress.addressLine1,
          }
        : null,
    [selectedAddress],
  );

  return (
    <Modal {...props} onClose={handleClose} isDissmissable={!isSubmitting}>
      <ModalHeader
        title={`${operation} District`}
        subtitle={`${operation} ${!isEdit ? "new" : ""} district here. Click save when you're done.`}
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
                placeholder: "Enter district name",
                disabled: isSubmitting,
              }}
              required
              orientation="horizontal"
              error={fieldState.error?.message}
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
              error={fieldState.error?.message}
              comboboxProps={{
                value: selectedAddressOption,
                onValueChange: (option) => {
                  field.onChange(option ? String(option.value) : "");
                },
                items: addressOptions,
                filteredItems: addressOptions,
                onInputValueChange: (value) => {
                  setAddressSearch(value);
                },
              }}
              isLoading={isLoadingAddresses}
              isFetching={isFetchingAddresses}
              placeholder="Select address"
              onAddNew={() => setIsAddressModalOpen(true)}
              addNewLabel="Add New Address"
            />
          )}
        />
        <DialogFooter>
          <Button type="submit" variant="default" loading={isSubmitting}>
            Save
          </Button>
        </DialogFooter>
      </form>
      <AddressModal
        isOpen={isAddressModalOpen}
        onClose={() => setIsAddressModalOpen(false)}
        onCreated={async (address) => {
          setValue("addressId", address.addressId, {
            shouldValidate: true,
            shouldDirty: true,
          });
          setIsAddressModalOpen(false);
          await refetchAddresses();
        }}
      />
    </Modal>
  );
};

export { DistrictModal };
