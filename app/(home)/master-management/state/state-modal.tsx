"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

import { FormDropdownSelect } from "@/components/common/FormDropdownSelect";
import InputWithLabel from "@/components/common/input-with-label";
import { Modal } from "@/components/common/modal";
import { ModalHeader } from "@/components/common/modal-header";
import { Button } from "@/components/ui/button";

import { getCountries } from "@/lib/api/master-management/countries/countries";
import { createState } from "@/lib/api/master-management/states";
import {
  stateDefaultValues,
  StateFormValues,
  stateSchema,
} from "@/lib/schemas/master-management/state";
import { InputWithLabelVariant } from "@/lib/types/common";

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

  return (
    <Modal isOpen={isOpen} onClose={handleClose}>
      <div className="w-full">
        <ModalHeader
          title="Add State"
          subtitle="Create new state here. Click save when you're done."
        />
      </div>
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
              }}
              required={true}
              variant={InputWithLabelVariant.ROW}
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
              }}
              required={true}
              variant={InputWithLabelVariant.ROW}
              error={fieldState.error?.message}
            />
          )}
        />
        <Controller
          control={control}
          name="countryId"
          render={({ field, fieldState }) => (
            <FormDropdownSelect
              label="Country"
              isRequired
              value={field.value}
              onChange={field.onChange}
              options={countries.map((c) => ({
                id: c.countryId,
                label: c.name ?? "",
              }))}
              isLoading={isLoadingCountries}
              placeholder="Select country"
              loadingText="Loading countries..."
              emptyText="No countries found"
              errorMessage={fieldState.error?.message}
            />
          )}
        />
        <div className="flex justify-end gap-3 mt-4 md:col-span-2">
          <Button
            type="button"
            onClick={handleClose}
            variant="outline"
            disabled={isSubmitting}
            className="w-1/2 text-sm hover:opacity-90 font-medium rounded-lg text-center min-w-20 w-full md:w-auto"
          >
            Save as Draft
          </Button>
          <Button
            type="submit"
            variant="default"
            disabled={isSubmitting}
            className="w-1/2 text-sm hover:opacity-90 font-medium rounded-lg text-center min-w-20 w-full md:w-auto"
          >
            {isSubmitting ? "Saving..." : "Save & Publish"}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export { StateModal };
