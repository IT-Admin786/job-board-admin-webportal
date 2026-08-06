import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

import { Modal, ModalHeader } from "@/components/common";
import InputWithLabel from "@/components/common/input-with-label";
import { Button } from "@/components/ui/button";

import { createLanguage } from "@/lib/api/master-management/languages";
import {
  LanguageDefaultValues,
  LanguageFormValues,
  LanguageSchema,
} from "@/lib/schemas/master-management/language/language-schema";

type LanguageModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

const LanguageModal = ({ isOpen, onClose }: LanguageModalProps) => {
  const router = useRouter();

  const {
    reset,
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<LanguageFormValues>({
    resolver: zodResolver(LanguageSchema),
    defaultValues: LanguageDefaultValues,
  });

  const { mutateAsync: createLanguageMutation } = useMutation({
    mutationFn: createLanguage,
  });

  const onSubmit = async (data: LanguageFormValues) => {
    const response = await createLanguageMutation(data);

    if (!response.success) {
      toast.error(response.message || "Failed to create language");
      return;
    }

    reset();
    handleClose();
    router.refresh();
    toast.success(response.message || "Language saved successfully");
  };

  function handleClose() {
    reset();
    onClose();
  }

  return (
    <>
      <Modal isOpen={isOpen} onClose={handleClose}>
        <ModalHeader title="Language" subtitle="Manage supported languages" />
        <form
          className="flex flex-col gap-4 mt-6"
          onSubmit={handleSubmit(onSubmit)}
        >
          <Controller
            name="name"
            control={control}
            render={({ field, fieldState }) => (
              <InputWithLabel
                inputProps={{
                  ...field,
                  placeholder: "Enter Language Name",
                  autoComplete: "off",
                }}
                label="Language Name"
                required
                error={fieldState.error?.message}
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
              disabled={isSubmitting}
              variant="default"
              className="w-1/2 text-sm hover:opacity-90 font-medium rounded-lg text-center min-w-20 w-full md:w-auto"
            >
              {isSubmitting ? "Saving..." : "Save & Publish"}
            </Button>
          </div>
        </form>
      </Modal>
    </>
  );
};

export default LanguageModal;
