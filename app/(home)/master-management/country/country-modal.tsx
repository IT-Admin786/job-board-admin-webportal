import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";

import InputWithLabel from "@/components/common/input-with-label";
import { Modal } from "@/components/common/modal";
import { ModalHeader } from "@/components/common/modal-header";
import { Button } from "@/components/ui/button";

import {
  CountryFormValues,
  defaultValues,
  getCountryValidationSchema,
} from "@/lib/schemas/master-management/country";
import { InputWithLabelVariant } from "@/lib/types/common";

interface CountryDetailsProps {
  isOpen: boolean;
  onClose: () => void;
}

const CountryModal = ({ isOpen, onClose }: CountryDetailsProps) => {
  const {
    handleSubmit,
    reset,
    control,
    formState: { isSubmitting },
  } = useForm<CountryFormValues>({
    resolver: zodResolver(getCountryValidationSchema),
    defaultValues,
  });

  const onSubmit = (data: CountryFormValues) => {
    console.log("Form submitted successfully:", data);
    reset();
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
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
                  labelProps={{ children: "Country Name" }}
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
                  labelProps={{ children: "ISO2 Code" }}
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
                  labelProps={{ children: "ISO3 Code" }}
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
                  labelProps={{ children: "Phone Code" }}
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
                  labelProps={{ children: "Currency Code" }}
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
            <Controller
              name="timezone"
              control={control}
              render={({ field, fieldState }) => (
                <InputWithLabel
                  labelProps={{ children: "Time Zone" }}
                  inputProps={{
                    ...field,
                    placeholder: "e.g. UTC-5",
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
                onClick={onClose}
                variant="outline"
                className="w-1/2 text-sm hover:opacity-90 font-medium rounded-lg text-center min-w-20 w-full md:w-auto"
              >
                Save as Draft
              </Button>
              <Button
                type="submit"
                disabled={isSubmitting}
                variant="default"
                className="w-1/2 text-sm hover:opacity-90 font-medium rounded-lg text-center min-w-20 w-full md:w-auto"
              >
                {isSubmitting ? "Saving..." : "Save & Publish"}
              </Button>
            </div>
          </div>
        </form>
      </div>
    </Modal>
  );
};

export { CountryModal };
