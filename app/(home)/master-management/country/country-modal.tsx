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
import { DialogFooter } from "@/components/ui/dialog";

import { createCountry } from "@/lib/api/master-management/countries";
import {
  countryDefaultValues,
  CountryFormValues,
  countrySchema,
} from "@/lib/schemas/master-management/country";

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

  const { mutateAsync: createCountryMutation } = useMutation({
    mutationFn: createCountry,
  });

  const onSubmit = async (data: CountryFormValues) => {
    const response = await createCountryMutation(data);

    if (!response.success) {
      toast.error(response.message || "Failed to create country");
      return;
    }
    handleClose();
    router.refresh();
    toast.success(response.message || "Country saved successfully");
  };

  const handleClose = () => {
    reset();
    onClose();
  };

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
      </div>
    </Modal>
  );
};

export { CountryModal };
