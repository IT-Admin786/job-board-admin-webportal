"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

import { Modal, ModalHeader } from "@/components/common";
import InputWithLabel from "@/components/common/input-with-label";
import { Button } from "@/components/ui/button";
import { DialogFooter } from "@/components/ui/dialog";

import {
  createCertificationAreaType,
  updateCertificationAreaType,
} from "@/lib/api/master-management/certification-area-types";
import {
  CertificationAreaType,
  certificationAreaTypeDefaultValues,
  CertificationAreaTypeFormValues,
  certificationAreaTypeSchema,
} from "@/lib/schemas/master-management/certification-area-type/certification-area-type-schema";
import { ModalPropsWithoutChildren } from "@/lib/types";
import { getApiMessage } from "@/lib/utils";

type CertificationAreaTypeModalProps = ModalPropsWithoutChildren & {
  defaultValues?: CertificationAreaType;
};

const CertificationAreaTypeModal = ({
  defaultValues,
  ...props
}: CertificationAreaTypeModalProps) => {
  const isEdit = defaultValues !== undefined;
  const operation = isEdit ? "Update" : "Add";
  const router = useRouter();

  const {
    reset,
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<CertificationAreaTypeFormValues>({
    resolver: zodResolver(certificationAreaTypeSchema),
    defaultValues: certificationAreaTypeDefaultValues,
  });

  const { mutateAsync: createCertificationAreaTypeMutation } = useMutation({
    mutationFn: createCertificationAreaType,
  });

  const { mutateAsync: updateCertificationAreaTypeMutation } = useMutation({
    mutationFn: updateCertificationAreaType,
  });

  const handleClose = () => {
    reset(certificationAreaTypeDefaultValues);
    props.onClose();
  };

  const onSubmit = async (payload: CertificationAreaTypeFormValues) => {
    const response = isEdit
      ? await updateCertificationAreaTypeMutation({
          certificationAreaTypeId: defaultValues.certificationAreaTypeId,
          certificationAreaType: payload,
        })
      : await createCertificationAreaTypeMutation(payload);

    if (!response.success) {
      toast.error(getApiMessage(response));
      return;
    }
    handleClose();
    router.refresh();
    toast.success(getApiMessage(response));
  };

  useEffect(() => {
    if (isEdit) {
      reset(defaultValues);
    }
  }, [defaultValues, isEdit, reset]);

  return (
    <Modal {...props} onClose={handleClose} isDissmissable={!isSubmitting}>
      <ModalHeader
        title={`${operation} Certification Area Type`}
        subtitle="Manage certification area types"
      />
      <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
        <Controller
          name="name"
          control={control}
          render={({ field, fieldState }) => (
            <InputWithLabel
              inputProps={{
                ...field,
                placeholder: "Enter certification area type name",
                autoComplete: "off",
                disabled: isSubmitting,
              }}
              label="Name"
              required
              orientation="horizontal"
              error={fieldState.error?.message}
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

export { CertificationAreaTypeModal };
