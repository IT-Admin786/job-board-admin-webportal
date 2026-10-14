"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

import { FileUpload, Modal, ModalHeader } from "@/components/common";
import InputWithLabel from "@/components/common/input-with-label";
import { Button } from "@/components/ui/button";
import { DialogFooter } from "@/components/ui/dialog";

import { uploadMedia } from "@/lib/api/master-management/media";
import {
  MEDIA_MAX_FILE_SIZE_BYTES,
  MediaMimeType,
} from "@/lib/constants/master-management";
import {
  mediaUploadDefaultValues,
  MediaUploadFormInput,
  MediaUploadFormValues,
  mediaUploadSchema,
} from "@/lib/schemas/master-management/media";
import { ModalPropsWithoutChildren } from "@/lib/types";
import { formatFileSize, getApiMessage } from "@/lib/utils";

export function MediaUploadModal(props: ModalPropsWithoutChildren) {
  const router = useRouter();

  const {
    reset,
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<MediaUploadFormInput, unknown, MediaUploadFormValues>({
    resolver: zodResolver(mediaUploadSchema),
    defaultValues: mediaUploadDefaultValues,
  });

  const { mutateAsync: uploadMediaMutation } = useMutation({
    mutationFn: uploadMedia,
  });

  const handleClose = () => {
    reset(mediaUploadDefaultValues);
    props.onClose();
  };

  const onSubmit = async (payload: MediaUploadFormValues) => {
    const response = await uploadMediaMutation(payload);

    if (!response.success) {
      toast.error(getApiMessage(response));
      return;
    }
    handleClose();
    router.refresh();
    toast.success(getApiMessage(response));
  };

  return (
    <Modal {...props} onClose={handleClose} isDissmissable={!isSubmitting}>
      <ModalHeader
        title="Upload Media"
        subtitle="Add an image, video or document to the media library"
      />
      <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
        <Controller
          name="file"
          control={control}
          render={({ field, fieldState }) => (
            <FileUpload
              label="File"
              description={`JPEG, PNG, WebP, GIF, MP4, WebM, PDF, DOC, DOCX or TXT up to ${formatFileSize(MEDIA_MAX_FILE_SIZE_BYTES)}`}
              accept={Object.values(MediaMimeType).join(",")}
              required
              file={field.value ?? undefined}
              onFileChange={field.onChange}
              loading={isSubmitting}
              error={fieldState.error?.message}
            />
          )}
        />
        <Controller
          name="altText"
          control={control}
          render={({ field, fieldState }) => (
            <InputWithLabel
              inputProps={{
                ...field,
                placeholder: "Describe the media for screen readers",
                autoComplete: "off",
                disabled: isSubmitting,
              }}
              label="Alt Text"
              error={fieldState.error?.message}
            />
          )}
        />
        <DialogFooter>
          <Button type="submit" loading={isSubmitting}>
            Upload
          </Button>
        </DialogFooter>
      </form>
    </Modal>
  );
}
