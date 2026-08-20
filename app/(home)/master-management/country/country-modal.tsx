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
import { SwitchInput } from "@/components/common/switch-input";
import { Button } from "@/components/ui/button";
import { DialogFooter } from "@/components/ui/dialog";

import {
  createCountry,
  updateCountry,
} from "@/lib/api/master-management/countries";
import { DEFAULT_API_ERROR_MESSAGE } from "@/lib/constants";
import {
  ApiCountry,
  Country,
  countryDefaultValues,
  countrySchema,
} from "@/lib/schemas/master-management/country";
import { ModalPropsWithoutChildren } from "@/lib/types";
import { getApiMessage } from "@/lib/utils";

type CountryModalProps = ModalPropsWithoutChildren & {
  defaultValues?: ApiCountry;
};

const CountryModal = ({ defaultValues, ...props }: CountryModalProps) => {
  const isEdit = defaultValues !== undefined;
  const operation = isEdit ? "Update" : "Create";
  const router = useRouter();

  const {
    handleSubmit,
    reset,
    control,
    formState: { isSubmitting },
  } = useForm<Country>({
    resolver: zodResolver(countrySchema),
    defaultValues: countryDefaultValues,
  });

  const { mutateAsync: createCountryMutation } = useMutation({
    mutationFn: createCountry,
  });

  const { mutateAsync: updateCountryMutation } = useMutation({
    mutationFn: updateCountry,
  });

  const handleOnClose = () => {
    reset(countryDefaultValues);
    props.onClose();
  };

  const onSubmit = async (payload: Country) => {
    let success = false;
    let message = DEFAULT_API_ERROR_MESSAGE;
    const status = payload.deactivated;

    if (payload.deactivated !== undefined) {
      payload.deactivated = !status;
    }

    if (isEdit) {
      const response = await updateCountryMutation({
        countryId: defaultValues.countryId,
        country: payload,
      });
      success = response.success;
      message = getApiMessage(response);
    } else {
      const response = await createCountryMutation(payload);
      success = response.success;
      message = getApiMessage(response);
    }

    if (success) {
      toast.success(message);
      handleOnClose();
      router.refresh();
    } else {
      toast.error(message);
    }
  };

  useEffect(() => {
    if (isEdit) {
      reset({
        ...defaultValues,
        deactivated: !Boolean(defaultValues.deactivatedAt),
      });
    }
  }, [defaultValues, isEdit, reset]);

  return (
    <Modal {...props} onClose={handleOnClose}>
      <ModalHeader
        title={`${operation} Country`}
        subtitle={`${operation} ${!isEdit ? "new" : ""} country`}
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
        <div className="flex flex-col gap-6">
          <Controller
            name="name"
            control={control}
            render={({ field, fieldState }) => (
              <InputWithLabel
                label="Country Name"
                inputProps={{
                  ...field,
                  placeholder: "e.g. United States",
                  autoComplete: "off",
                }}
                required={true}
                error={fieldState.error?.message}
                orientation="horizontal"
              />
            )}
          />
          <Controller
            name="iso2Code"
            control={control}
            render={({ field, fieldState }) => (
              <InputWithLabel
                label="ISO2 Code"
                inputProps={{
                  ...field,
                  placeholder: "e.g. US",
                  autoComplete: "off",
                }}
                required={true}
                error={fieldState.error?.message}
                orientation="horizontal"
              />
            )}
          />
          <Controller
            name="iso3Code"
            control={control}
            render={({ field, fieldState }) => (
              <InputWithLabel
                label="ISO3 Code"
                inputProps={{
                  ...field,
                  placeholder: "e.g. USA",
                  autoComplete: "off",
                }}
                required={true}
                error={fieldState.error?.message}
                orientation="horizontal"
              />
            )}
          />
          <Controller
            name="phoneCode"
            control={control}
            render={({ field, fieldState }) => (
              <InputWithLabel
                label="Phone Code"
                inputProps={{
                  ...field,
                  placeholder: "e.g. +1",
                  autoComplete: "off",
                }}
                required={true}
                error={fieldState.error?.message}
                orientation="horizontal"
              />
            )}
          />
          <Controller
            name="currencyCode"
            control={control}
            render={({ field, fieldState }) => (
              <InputWithLabel
                label="Currency Code"
                inputProps={{
                  ...field,
                  placeholder: "e.g. USD",
                  autoComplete: "off",
                }}
                required={true}
                error={fieldState.error?.message}
                orientation="horizontal"
              />
            )}
          />
          <DialogFooter>
            <Button type="submit" variant="default" loading={isSubmitting}>
              {isSubmitting ? "Saving..." : "Save & Publish"}
            </Button>
          </DialogFooter>
        </div>
      </form>
    </Modal>
  );
};

export { CountryModal };
