import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";

import InputWithLabel from "@/components/common/input-with-label";
import { Modal } from "@/components/common/modal";
import { ModalHeader } from "@/components/common/modal-header";
import { Button } from "@/components/ui/button";

import {
  getStateValidationSchema,
  stateDefaultValues,
  StateFormValues,
} from "@/lib/schemas/master-management/state";
import { InputWithLabelVariant } from "@/lib/types/common";

interface StateDetailsProps {
  isOpen: boolean;
  onClose: () => void;
}

const StateModal = ({ isOpen, onClose }: StateDetailsProps) => {
  const {
    handleSubmit,
    reset,
    control,
    formState: { isSubmitting },
  } = useForm<StateFormValues>({
    resolver: zodResolver(getStateValidationSchema()),
    defaultValues: stateDefaultValues,
  });

  const onSubmit = async (data: StateFormValues) => {
    try {
      console.log("Form Submitted:", data);
      reset();
      onClose();
    } catch (error) {
      console.error("Failed to save state:", error);
    }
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
        {/* State Name */}
        <Controller
          name="stateName"
          control={control}
          render={({ field, fieldState }) => (
            <InputWithLabel
              inputProps={{ ...field }}
              labelProps={{ children: "State Name" }}
              required={true}
              variant={InputWithLabelVariant.ROW}
              error={fieldState.error?.message}
            />
          )}
        />

        {/* State Code */}
        <Controller
          name="stateCode"
          control={control}
          render={({ field, fieldState }) => (
            <InputWithLabel
              inputProps={{ ...field }}
              labelProps={{ children: "State Code" }}
              required={true}
              variant={InputWithLabelVariant.ROW}
              error={fieldState.error?.message}
            />
          )}
        />

        {/* Country ID */}
        <Controller
          name="countryId"
          control={control}
          render={({ field, fieldState }) => (
            <InputWithLabel
              inputProps={{ ...field }}
              labelProps={{ children: "Country ID" }}
              required={true}
              variant={InputWithLabelVariant.ROW}
              error={fieldState.error?.message}
            />
          )}
        />

        {/* Action Buttons */}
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
