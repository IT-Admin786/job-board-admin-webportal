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
import { SwitchInput } from "@/components/common/switch-input";
import { Button } from "@/components/ui/button";
import { DialogFooter } from "@/components/ui/dialog";

import { createCity, updateCity } from "@/lib/api/master-management/city";
import { getStates } from "@/lib/api/master-management/states/states";
import {
  City,
  cityDefaultValues,
  CityFormValues,
  citySchema,
} from "@/lib/schemas/master-management/city/city-schema";
import { ModalPropsWithoutChildren } from "@/lib/types";
import { debugLog, getApiMessage } from "@/lib/utils";

type CityModalProps = ModalPropsWithoutChildren & {
  defaultValues?: City;
};

const CitiesModal = ({ defaultValues, ...props }: CityModalProps) => {
  const isEdit = defaultValues !== undefined;
  const operation = isEdit ? "Update" : "Add";
  const router = useRouter();

  const {
    handleSubmit,
    reset,
    control,
    formState: { isSubmitting },
  } = useForm<CityFormValues>({
    resolver: zodResolver(citySchema),
    defaultValues: cityDefaultValues,
    mode: "onSubmit",
    reValidateMode: "onSubmit",
  });

  const { mutateAsync: createCityMutation } = useMutation({
    mutationFn: createCity,
  });

  const { mutateAsync: updateCityMutation } = useMutation({
    mutationFn: updateCity,
  });

  const handleClose = () => {
    reset(cityDefaultValues);
    props.onClose();
  };

  const onSubmit = async (payload: CityFormValues) => {
    const status = payload.deactivated;

    if (payload.deactivated !== undefined) {
      payload.deactivated = !status;
    }

    const response =
      isEdit && defaultValues
        ? await updateCityMutation({
            cityId: defaultValues.cityId,
            city: payload,
          })
        : await createCityMutation(payload);

    if (!response.success) {
      toast.error(getApiMessage(response));
      return;
    }
    handleClose();
    router.refresh();
    toast.success(getApiMessage(response));
  };

  useEffect(() => {
    debugLog.info(defaultValues);
    if (isEdit && defaultValues) {
      reset({
        name: defaultValues.name,
        code: defaultValues.code,
        stateId: String(defaultValues.stateId),
        deactivated: !Boolean(defaultValues.deactivatedAt),
      });
    }
  }, [defaultValues, isEdit, reset]);

  const { data: statesData = [], isLoading: isLoadingStates } = useQuery({
    queryKey: ["states"],
    queryFn: async () => {
      const response = await getStates({});
      return response.data ?? [];
    },
    enabled: props.isOpen,
  });

  const selectedStateId = useWatch({ control, name: "stateId" });

  const selectedState = statesData.find(
    (state) => String(state.stateId) === String(selectedStateId),
  );

  const selectedOption = selectedState
    ? { value: selectedState.stateId, label: selectedState.name }
    : null;

  return (
    <Modal {...props} onClose={handleClose} isDissmissable={!isSubmitting}>
      <ModalHeader
        title={`${operation} City`}
        subtitle={`${operation} ${!isEdit ? "new" : ""} city here. Click save when you're done.`}
      />
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <Controller
          name="deactivated"
          control={control}
          render={({ field, fieldState }) => (
            <SwitchInput
              orientation="horizontal"
              disabled={isSubmitting}
              label="Status"
              startLabel="Inactive"
              endLabel="Active"
              error={fieldState.error?.message}
              checked={field.value}
              onCheckedChange={field.onChange}
            />
          )}
        />
        <Controller
          name="name"
          control={control}
          render={({ field, fieldState }) => (
            <InputWithLabel
              label="City Name"
              inputProps={{
                ...field,
                autoComplete: "off",
                placeholder: "Enter city name",
                disabled: isSubmitting,
              }}
              required={true}
              orientation="horizontal"
              error={fieldState.error?.message}
            />
          )}
        />
        <Controller
          name="code"
          control={control}
          render={({ field, fieldState }) => (
            <InputWithLabel
              label="City Code"
              inputProps={{
                ...field,
                autoComplete: "off",
                placeholder: "Enter city code",
                disabled: isSubmitting,
              }}
              required={true}
              orientation="horizontal"
              error={fieldState.error?.message}
            />
          )}
        />
        <Controller
          name="stateId"
          control={control}
          render={({ field, fieldState }) => (
            <SelectWithLabel
              label="State"
              required={true}
              error={fieldState.error?.message}
              orientation="horizontal"
              comboboxProps={{
                value: selectedOption,
                onValueChange: (option) => {
                  if (option) {
                    field.onChange(String(option.value));
                  } else {
                    field.onChange("");
                  }
                },
                items: statesData.map((c) => ({
                  value: c.stateId,
                  label: c.name ?? "",
                })),
              }}
              isLoading={isLoadingStates}
              placeholder="Select state"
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

export { CitiesModal };
