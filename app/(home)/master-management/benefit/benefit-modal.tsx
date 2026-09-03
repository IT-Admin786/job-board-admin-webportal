"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

import { Modal, ModalHeader } from "@/components/common";
import InputWithLabel from "@/components/common/input-with-label";
import { Button } from "@/components/ui/button";

import { createBenefit } from "@/lib/api/master-management/benefits";
import {
  benefitDefaultValues,
  BenefitFormValues,
  benefitSchema,
} from "@/lib/schemas/master-management/benefit/benefit-schema";

interface BenefitModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const BenefitModal = ({ isOpen, onClose }: BenefitModalProps) => {
  const router = useRouter();

  const {
    reset,
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<BenefitFormValues>({
    resolver: zodResolver(benefitSchema),
    defaultValues: benefitDefaultValues,
  });

  const { mutateAsync: createBenefitMutation } = useMutation({
    mutationFn: createBenefit,
  });

  const onSubmit = async (data: BenefitFormValues) => {
    const response = await createBenefitMutation(data);

    if (!response.success) {
      toast.error(response.message || "Failed to create benefit");
      return;
    }

    reset();
    handleClose();
    router.refresh();
    toast.success(response.message || "Benefit saved successfully");
  };

  function handleClose() {
    reset();
    onClose();
  }

  return (
    <Modal isOpen={isOpen} onClose={handleClose} isDissmissable={!isSubmitting}>
      <ModalHeader title="Benefit" subtitle="Manage benefits" />
      <form
        className="mt-6 flex flex-col gap-4"
        onSubmit={handleSubmit(onSubmit)}
      >
        <Controller
          name="name"
          control={control}
          render={({ field, fieldState }) => (
            <InputWithLabel
              inputProps={{
                ...field,
                placeholder: "Enter Benefit Name",
                autoComplete: "off",
                disabled: isSubmitting,
              }}
              label="Benefit Name"
              required
              error={fieldState.error?.message}
            />
          )}
        />
        <Button type="submit" loading={isSubmitting}>
          {isSubmitting ? "Saving..." : "Save & Publish"}
        </Button>
      </form>
    </Modal>
  );
};

export default BenefitModal;
