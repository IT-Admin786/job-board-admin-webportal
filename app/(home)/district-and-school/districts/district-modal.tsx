"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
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
import { Address } from "@/lib/schemas/district-and-school/address/address-schema";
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
  const queryClient = useQueryClient();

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
  const [isAddressComboboxOpen, setIsAddressComboboxOpen] = useState(false);
  const [isAddressModalOpen, setIsAddressModalOpen] = useState(false);
  const [createdAddress, setCreatedAddress] = useState<Address>();

  const handleClose = () => {
    reset(districtDefaultValues);
    setAddressSearch("");
    setCreatedAddress(undefined);
    props.onClose();
  };

  const onSubmit = async (payload: DistrictFormValues) => {
    const response = isEdit
      ? await updateDistrictMutation({
          districtId: defaultValues.districtId,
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

  const debouncedAddressSearch = useDebounce(addressSearch, 500);
  const { data: addresses = [], isFetching: isLoadingAddresses } = useQuery({
    queryKey: ["addresses", debouncedAddressSearch],
    queryFn: async () => {
      const response = await getAddresses({ search: debouncedAddressSearch });
      return response.data ?? [];
    },
    enabled: props.isOpen,
  });
  const addressOptions = [
    ...(createdAddress
      ? [
          {
            value: createdAddress.addressId,
            label: createdAddress.addressLine1,
          },
        ]
      : []),
    ...addresses.map((a) => ({
      value: a.addressId,
      label: a.addressLine1,
    })),
  ];
  const selectedAddressId = useWatch({ control, name: "addressId" });

  const selectedAddress =
    addresses.find((address) => address.addressId === selectedAddressId) ??
    (createdAddress?.addressId === selectedAddressId
      ? createdAddress
      : undefined) ??
    (defaultValues?.address?.addressId === selectedAddressId
      ? defaultValues?.address
      : undefined);
  const selectedAddressOption = selectedAddress
    ? { value: selectedAddress.addressId, label: selectedAddress.addressLine1 }
    : null;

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
              orientation="horizontal"
              error={fieldState.error?.message}
              comboboxProps={{
                open: isAddressComboboxOpen,
                onOpenChange: setIsAddressComboboxOpen,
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
              placeholder="Select address"
              onAddNew={() => {
                setIsAddressComboboxOpen(false);
                setIsAddressModalOpen(true);
              }}
              addNewLabel="Add New Address"
            />
          )}
        />
        <DialogFooter>
          <Button type="submit" variant="default" loading={isSubmitting}>
            {isSubmitting ? "Saving..." : "Save & Publish"}
          </Button>
        </DialogFooter>
      </form>
      <AddressModal
        isOpen={isAddressModalOpen}
        onClose={() => setIsAddressModalOpen(false)}
        onCreated={(address) => {
          setCreatedAddress(address);
          setValue("addressId", address.addressId, {
            shouldValidate: true,
            shouldDirty: true,
          });
          setIsAddressModalOpen(false);
          queryClient.invalidateQueries({ queryKey: ["addresses"] });
        }}
      />
    </Modal>
  );
};

export { DistrictModal };
