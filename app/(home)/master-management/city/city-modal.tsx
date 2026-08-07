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

    reset();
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
  return (
    <Modal isOpen={isOpen} onClose={handleClose}>
      <div className="w-full">
        <ModalHeader
          title="Add city"
          subtitle="Create new city here. Click save when you're done."
        />
      </div>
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
            <FormDropdownSelect
              label="State"
              value={field.value}
              onChange={field.onChange}
              options={statesData.map((c) => ({
                id: c.stateId,
                label: c.name ?? "",
              }))}
              isLoading={isLoadingStates}
              isRequired={true}
              placeholder="Select state"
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

export { CitiesModal };
