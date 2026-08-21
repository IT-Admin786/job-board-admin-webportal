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

import { getCountries } from "@/lib/api/master-management/countries/countries";
import { createState, updateState } from "@/lib/api/master-management/states";
import {
  State,
  stateDefaultValues,
  StateFormValues,
  stateSchema,
} from "@/lib/schemas/master-management/state";
import { ModalPropsWithoutChildren } from "@/lib/types";
import { getApiMessage } from "@/lib/utils";

type StateModalProps = ModalPropsWithoutChildren & {
  defaultValues?: State;
};

const StateModal = ({ defaultValues, ...props }: StateModalProps) => {
  const isEdit = defaultValues !== undefined;
  const operation = isEdit ? "Update" : "Add";
  const router = useRouter();

  const { data: countries = [], isLoading: isLoadingCountries } = useQuery({
    queryKey: ["countries"],
    queryFn: async () => {
      const response = await getCountries({});
      return response.data ?? [];
    },
    enabled: props.isOpen,
  });

  const {
    handleSubmit,
    reset,
    control,
    formState: { isSubmitting },
  } = useForm<StateFormValues>({
    resolver: zodResolver(stateSchema),
    defaultValues: stateDefaultValues,
    mode: "onSubmit",
    reValidateMode: "onSubmit",
  });

  const { mutateAsync: createStateMutation } = useMutation({
    mutationFn: createState,
  });

  const { mutateAsync: updateStateMutation } = useMutation({
    mutationFn: updateState,
  });

  const handleClose = () => {
    reset(stateDefaultValues);
    props.onClose();
  };

  const onSubmit = async (payload: StateFormValues) => {
    const status = payload.deactivated;

    if (payload.deactivated !== undefined) {
      payload.deactivated = !status;
    }

    const response =
      isEdit && defaultValues
        ? await updateStateMutation({
            stateId: defaultValues.stateId,
            state: payload,
          })
        : await createStateMutation(payload);

    if (!response.success) {
      toast.error(getApiMessage(response));
      return;
    }
    handleClose();
    router.refresh();
    toast.success(getApiMessage(response));
  };

  useEffect(() => {
    if (isEdit && defaultValues) {
      reset({
        name: defaultValues.name,
        code: defaultValues.code,
        countryId: String(defaultValues.countryId),
        deactivated: !Boolean(defaultValues.deactivatedAt),
      });
    }
  }, [defaultValues, isEdit, reset]);

  const selectedCountryId = useWatch({ control, name: "countryId" });

  const selectedCountry = countries.find(
    (country) => country.countryId === Number(selectedCountryId),
  );
  const selectedOption = selectedCountry
    ? { value: selectedCountry.countryId, label: selectedCountry.name }
    : null;

  return (
    <Modal {...props} onClose={handleClose} isDissmissable={!isSubmitting}>
      <ModalHeader
        title={`${operation} State`}
        subtitle={`${operation} ${!isEdit ? "new" : ""} state here. Click save when you're done.`}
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
              label="State Name"
              inputProps={{
                ...field,
                autoComplete: "off",
                placeholder: "Enter state name",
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
              label="State Code"
              inputProps={{
                ...field,
                autoComplete: "off",
                placeholder: "Enter state code",
                disabled: isSubmitting,
              }}
              required={true}
              orientation="horizontal"
              error={fieldState.error?.message}
            />
          )}
        />
        <Controller
          control={control}
          name="countryId"
          render={({ field, fieldState }) => (
            <SelectWithLabel
              label="Country"
              required
              orientation="horizontal"
              error={fieldState.error?.message}
              comboboxProps={{
                value: selectedOption,
                onValueChange: (option) => {
                  if (option) {
                    field.onChange(String(option.value));
                  } else {
                    field.onChange("");
                  }
                },
                items: countries.map((c) => ({
                  value: c.countryId,
                  label: c.name ?? "",
                })),
              }}
              isLoading={isLoadingCountries}
              placeholder="Select country"
              loadingText="Loading countries..."
              emptyText="No countries found"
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

export { StateModal };
