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
  createMaster,
  updateMaster,
} from "@/lib/api/master-management/masters";
import {
  ApiMaster,
  masterDefaultValue,
  MasterFormValues,
  masterSchema,
} from "@/lib/schemas/master-management/master/master-schema";
import { ModalPropsWithoutChildren } from "@/lib/types";
import { getApiMessage } from "@/lib/utils";

type MasterModalProps = ModalPropsWithoutChildren & {
  defaultValues?: ApiMaster;
};
const MasterModal = ({ defaultValues, ...props }: MasterModalProps) => {
  const router = useRouter();

  const {
    handleSubmit,
    reset,
    control,
    formState: { isSubmitting },
  } = useForm<MasterFormValues>({
    resolver: zodResolver(masterSchema),
    defaultValues: masterDefaultValue,
  });
  const isEdit = defaultValues !== undefined;
  const operation = isEdit ? "Update" : "Add";

  const { mutateAsync: createMasterMutation } = useMutation({
    mutationFn: createMaster,
  });

  const { mutateAsync: updateMasterMutation } = useMutation({
    mutationFn: updateMaster,
  });

  const handleClose = () => {
    reset(masterDefaultValue);
    props.onClose();
  };

  const onSubmit = async (payload: MasterFormValues) => {
    const response = isEdit
      ? await updateMasterMutation({
          masterId: defaultValues.masterId,
          master: payload,
        })
      : await createMasterMutation(payload);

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
    <>
      <Modal isOpen={props.isOpen} onClose={handleClose}>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <ModalHeader
            title={`${operation} master`}
            subtitle={`You can ${operation} master from here`}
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
                  placeholder: "Enter master name",
                  disabled: isSubmitting,
                }}
                required
                orientation="horizontal"
                error={fieldState.error?.message}
              />
            )}
          />
          <Controller
            name="description"
            control={control}
            render={({ field, fieldState }) => (
              <InputWithLabel
                label="Description"
                inputProps={{
                  ...field,
                  autoComplete: "off",
                  placeholder: "Describe your master",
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
    </>
  );
};

export { MasterModal };
