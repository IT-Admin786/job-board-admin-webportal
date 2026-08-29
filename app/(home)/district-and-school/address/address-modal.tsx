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
import { Button } from "@/components/ui/button";
import { DialogFooter } from "@/components/ui/dialog";

import {
  createAddress,
  updateAddress,
} from "@/lib/api/district-and-school/address";
import { getCities } from "@/lib/api/master-management/city/city";
import { getCountries } from "@/lib/api/master-management/countries/countries";
import { getStates } from "@/lib/api/master-management/states/states";
import {
  Address,
  addressDefaultValues,
  addressEditSchema,
  AddressFormValues,
  addressSchema,
} from "@/lib/schemas/district-and-school/address/address-schema";
import { ModalPropsWithoutChildren } from "@/lib/types";
import { getApiMessage } from "@/lib/utils";

type AddressModalProps = ModalPropsWithoutChildren & {
  defaultValues?: Address;
};

const AddressModal = ({ defaultValues, ...props }: AddressModalProps) => {
  const isEdit = defaultValues !== undefined;
  const operation = isEdit ? "Update" : "Add";
  const router = useRouter();

  const {
    handleSubmit,
    reset,
    control,
    formState: { isSubmitting },
  } = useForm<AddressFormValues>({
    resolver: (values, context, options) =>
      (isEdit ? zodResolver(addressEditSchema) : zodResolver(addressSchema))(
        values,
        context,
        options,
      ),
    defaultValues: addressDefaultValues,
    mode: "onSubmit",
    reValidateMode: "onSubmit",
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
    const { latitude, longitude, ...rest } = payload;
    const coordinates =
      latitude && longitude ? `${latitude},${longitude}` : undefined;

    const response = isEdit
      ? await updateAddressMutation({
          addressId: defaultValues.addressId,
          address: { ...rest, coordinates },
        })
      : await createAddressMutation({ ...rest, coordinates });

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
      const coordinates = defaultValues.location?.coordinates;
      const [longitude, latitude] = Array.isArray(coordinates)
        ? coordinates
        : [undefined, undefined];

      reset({
        addressLine1: defaultValues.addressLine1,
        addressLine2: defaultValues.addressLine2 ?? "",
        countryId: String(defaultValues.countryId),
        stateId: String(defaultValues.stateId),
        cityId: String(defaultValues.cityId),
        zipCode: defaultValues.zipCode,
        latitude: latitude !== undefined ? String(latitude) : "",
        longitude: longitude !== undefined ? String(longitude) : "",
      });
    }
  }, [defaultValues, isEdit, reset]);

  const { data: countries = [], isLoading: isLoadingCountries } = useQuery({
    queryKey: ["countries"],
    queryFn: async () => {
      const response = await getCountries({});
      return response.data ?? [];
    },
    enabled: props.isOpen,
  });

  const { data: states = [], isLoading: isLoadingStates } = useQuery({
    queryKey: ["states"],
    queryFn: async () => {
      const response = await getStates({});
      return response.data ?? [];
    },
    enabled: props.isOpen,
  });

  const { data: cities = [], isLoading: isLoadingCities } = useQuery({
    queryKey: ["cities"],
    queryFn: async () => {
      const response = await getCities({});
      return response.data ?? [];
    },
    enabled: props.isOpen,
  });

  const selectedCountryId = useWatch({ control, name: "countryId" });
  const selectedStateId = useWatch({ control, name: "stateId" });
  const selectedCityId = useWatch({ control, name: "cityId" });

  const selectedCountry = countries.find(
    (country) => String(country.countryId) === String(selectedCountryId),
  );
  const selectedCountryOption = selectedCountry
    ? { value: selectedCountry.countryId, label: selectedCountry.name }
    : null;

  const selectedState = states.find(
    (state) => String(state.stateId) === String(selectedStateId),
  );
  const selectedStateOption = selectedState
    ? { value: selectedState.stateId, label: selectedState.name }
    : null;

  const selectedCity = cities.find(
    (city) => String(city.cityId) === String(selectedCityId),
  );
  const selectedCityOption = selectedCity
    ? { value: selectedCity.cityId, label: selectedCity.name }
    : null;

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
          name="countryId"
          control={control}
          render={({ field, fieldState }) => (
            <SelectWithLabel
              label="Country"
              required
              orientation="horizontal"
              error={fieldState.error?.message}
              comboboxProps={{
                value: selectedCountryOption,
                onValueChange: (option) => {
                  field.onChange(option ? String(option.value) : "");
                },
                items: countries.map((c) => ({
                  value: c.countryId,
                  label: c.name ?? "",
                })),
              }}
              isLoading={isLoadingCountries}
              placeholder="Select country"
            />
          )}
        />
        <Controller
          name="stateId"
          control={control}
          render={({ field, fieldState }) => (
            <SelectWithLabel
              label="State"
              required
              orientation="horizontal"
              error={fieldState.error?.message}
              comboboxProps={{
                value: selectedStateOption,
                onValueChange: (option) => {
                  field.onChange(option ? String(option.value) : "");
                },
                items: states.map((s) => ({
                  value: s.stateId,
                  label: s.name ?? "",
                })),
              }}
              isLoading={isLoadingStates}
              placeholder="Select state"
            />
          )}
        />
        <Controller
          name="cityId"
          control={control}
          render={({ field, fieldState }) => (
            <SelectWithLabel
              label="City"
              required
              orientation="horizontal"
              error={fieldState.error?.message}
              comboboxProps={{
                value: selectedCityOption,
                onValueChange: (option) => {
                  field.onChange(option ? String(option.value) : "");
                },
                items: cities.map((c) => ({
                  value: c.cityId,
                  label: c.name ?? "",
                })),
              }}
              isLoading={isLoadingCities}
              placeholder="Select city"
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
                autoComplete: "off",
                placeholder: "Enter latitude",
                disabled: isSubmitting,
              }}
              required={!isEdit}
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
                autoComplete: "off",
                placeholder: "Enter longitude",
                disabled: isSubmitting,
              }}
              required={!isEdit}
              orientation="horizontal"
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

export { AddressModal };
