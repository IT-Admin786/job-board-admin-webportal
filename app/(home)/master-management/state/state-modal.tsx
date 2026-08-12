"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { Controller, useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";

import InputWithLabel from "@/components/common/input-with-label";
import { Modal } from "@/components/common/modal";
import { ModalHeader } from "@/components/common/modal-header";
import { SelectWithLabel } from "@/components/common/select-with-label";
import { Button } from "@/components/ui/button";
import { DialogFooter } from "@/components/ui/dialog";

import { getCountries } from "@/lib/api/master-management/countries/countries";
import { createState } from "@/lib/api/master-management/states";
import {
  stateDefaultValues,
  StateFormValues,
  stateSchema,
} from "@/lib/schemas/master-management/state";

interface StateDetailsProps {
  isOpen: boolean;
  onClose: () => void;
}

const StateModal = ({ isOpen, onClose }: StateDetailsProps) => {
  const router = useRouter();

  const { data: countries = [], isLoading: isLoadingCountries } = useQuery({
    queryKey: ["countries"],
    queryFn: async () => {
      const response = await getCountries({});
      return response.data ?? [];
    },
    enabled: isOpen,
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

  const onSubmit = async (data: StateFormValues) => {
    const response = await createStateMutation(data);

    if (!response.success) {
      toast.error(response.message || "Failed to create state");
      return;
    }
    reset();
    onClose();
    router.refresh();
    toast.success(response.message || "State saved successfully");
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  const selectedCountryId = useWatch({ control, name: "countryId" });

  const selectedCountry = countries.find(
    (country) => country.countryId === Number(selectedCountryId),
  );
  const selectedOption = selectedCountry
    ? { value: selectedCountry.countryId, label: selectedCountry.name }
    : null;

  return (
    <Modal isOpen={isOpen} onClose={handleClose} isDissmissable={!isSubmitting}>
      <ModalHeader
        title="Add State"
        subtitle="Create new state here. Click save when you're done."
      />
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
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
                    field.onChange(option.value);
                  } else {
                    field.onChange(null);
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
