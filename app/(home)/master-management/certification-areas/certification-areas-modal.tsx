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
  createCertificationArea,
  updateCertificationArea,
} from "@/lib/api/master-management/certification-areas";
import {
  ApiCertificationArea,
  certificationAreaDefaultValue,
  CertificationAreaFormValues,
  certificationAreaSchema,
} from "@/lib/schemas/master-management/certification-area";
import { ModalPropsWithoutChildren } from "@/lib/types";
import { getApiMessage } from "@/lib/utils";

type CertificationAreaModalProps = ModalPropsWithoutChildren & {
  defaultValues?: ApiCertificationArea;
};

const CertificationAreaModal = ({
  defaultValues,
  ...props
}: CertificationAreaModalProps) => {
  const router = useRouter();

  const {
    handleSubmit,
    reset,
    control,
    formState: { isSubmitting },
  } = useForm<CertificationAreaFormValues>({
    resolver: zodResolver(certificationAreaSchema),
    defaultValues: certificationAreaDefaultValue,
  });
  const isEdit = defaultValues !== undefined;
  const operation = isEdit ? "Update" : "Add";

  const { mutateAsync: createCertificationAreaMutation } = useMutation({
    mutationFn: createCertificationArea,
  });

  const { mutateAsync: updateCertificationAreaMutation } = useMutation({
    mutationFn: updateCertificationArea,
  });

  const handleClose = () => {
    reset(certificationAreaDefaultValue);
    props.onClose();
  };

  const onSubmit = async (payload: CertificationAreaFormValues) => {
    const response = isEdit
      ? await updateCertificationAreaMutation({
          certificationAreaId: defaultValues.certificationAreaId,
          certificationArea: payload,
        })
      : await createCertificationAreaMutation(payload);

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
    <Modal isOpen={props.isOpen} onClose={handleClose}>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <ModalHeader
          title={`${operation} certification area`}
          subtitle={`You can ${operation.toLowerCase()} a certification area from here`}
        />
        <Controller
          name="name"
          control={control}
          render={({ field, fieldState }) => (
            <InputWithLabel
              label="Name"
              inputProps={{
                ...field,
                autoComplete: "off",
                placeholder: "Enter certification area name",
                disabled: isSubmitting,
              }}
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

export { CertificationAreaModal };
