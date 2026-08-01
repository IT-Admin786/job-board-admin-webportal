"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

import InputWithLabel from "@/components/common/input-with-label";
import { Modal } from "@/components/common/modal";
import { ModalHeader } from "@/components/common/modal-header";
import { Button } from "@/components/ui/button";

import { createCountry } from "@/lib/api/master-management/countries";
import {
  countryDefaultValues,
  CountryFormValues,
  countrySchema,
} from "@/lib/schemas/master-management/country";
import { InputWithLabelVariant } from "@/lib/types/common";

interface CountryDetailsProps {
  isOpen: boolean;
  onClose: () => void;
}

const CountryModal = ({ isOpen, onClose }: CountryDetailsProps) => {
  const router = useRouter();

  const {
    handleSubmit,
    reset,
    control,
    formState: { isSubmitting },
  } = useForm<CountryFormValues>({
    resolver: zodResolver(countrySchema),
    defaultValues: countryDefaultValues,
    mode: "onSubmit",
    reValidateMode: "onSubmit",
  });

  const { mutateAsync: createCountryMutation, isPending } = useMutation({
    mutationFn: createCountry,
  });

  const onSubmit = async (data: CountryFormValues) => {
    try {
      const response = await createCountryMutation(data);

      if (!response.success) {
        toast.error(response.message || "Failed to create country");
        return;
      }

      reset();
      handleClose();
      router.refresh();
      toast.success(response.message || "Country saved successfully");
    } catch {
      toast.error("Failed to save country");
    }
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  const isSaving = isSubmitting || isPending;

  return (
    <Modal isOpen={isOpen} onClose={handleClose}>
      <div className="w-full">
        <ModalHeader
          title="Add Country"
          subtitle="Create new country here. Click save when you're done."
        />
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col gap-4 mt-6"
        >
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
                  variant={InputWithLabelVariant.ROW}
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
                  variant={InputWithLabelVariant.ROW}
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
                  variant={InputWithLabelVariant.ROW}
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
                  variant={InputWithLabelVariant.ROW}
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
                  variant={InputWithLabelVariant.ROW}
                />
              )}
            />
            <div className="flex justify-end gap-3 mt-4 md:col-span-2">
              <Button
                type="button"
                onClick={handleClose}
                variant="outline"
                disabled={isSaving}
                className="w-1/2 text-sm hover:opacity-90 font-medium rounded-lg text-center min-w-20 w-full md:w-auto"
              >
                Save as Draft
              </Button>
              <Button
                type="submit"
                disabled={isSaving}
                variant="default"
                className="w-1/2 text-sm hover:opacity-90 font-medium rounded-lg text-center min-w-20 w-full md:w-auto"
              >
                {isSaving ? "Saving..." : "Save & Publish"}
              </Button>
            </div>
          </div>
        </form>
      </div>
    </Modal>
  );
};

export { CountryModal };
