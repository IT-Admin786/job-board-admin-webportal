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

import { createCity } from "@/lib/api/master-management/city";
import { getStates } from "@/lib/api/master-management/states/states";
import {
  cityDefaultValues,
  CityFormValues,
  citySchema,
} from "@/lib/schemas/master-management/city/city-schema";

interface CityDetailsProps {
  isOpen: boolean;
  onClose: () => void;
}

const CitiesModal = ({ isOpen, onClose }: CityDetailsProps) => {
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

  const onSubmit = async (data: CityFormValues) => {
    const response = await createCityMutation(data);

    if (!response.success) {
      toast.error(response.message || "Failed to create city");
      return;
    }
    handleClose();
    router.refresh();
    toast.success(response.message || "City saved successfully");
  };

  const handleClose = () => {
    reset();
    onClose();
  };
  const { data: statesData = [], isLoading: isLoadingStates } = useQuery({
    queryKey: ["states"],
    queryFn: async () => {
      const response = await getStates({});
      return response.data ?? [];
    },
    enabled: isOpen,
  });

  const selectedStateId = useWatch({ control, name: "stateId" });

  const selectedState = statesData.find(
    (state) => state.stateId === Number(selectedStateId),
  );

  const selectedOption = selectedState
    ? { value: selectedState.stateId, label: selectedState.name }
    : null;

  return (
    <Modal isOpen={isOpen} onClose={handleClose} isDissmissable={!isSubmitting}>
      <ModalHeader
        title="Add city"
        subtitle="Create new city here. Click save when you're done."
      />
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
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
                    field.onChange(option.value);
                  } else {
                    field.onChange(null);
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
