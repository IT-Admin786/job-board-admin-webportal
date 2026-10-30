"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { RefreshCw } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

import { FileUpload, Modal, ModalHeader } from "@/components/common";
import InputWithLabel from "@/components/common/input-with-label";
import { Button } from "@/components/ui/button";
import { DialogFooter } from "@/components/ui/dialog";
import { MediaPreview } from "@/app/(home)/master-management/media/media-preview";

import { updateMedia } from "@/lib/api/master-management/media";
import {
  MEDIA_FILE_DESCRIPTION,
  MediaMimeType,
} from "@/lib/constants/master-management";
import {
  Media,
  mediaUpdateDefaultValues,
  MediaUpdateFormValues,
  mediaUpdateSchema,
} from "@/lib/schemas/master-management/media";
import { ModalPropsWithoutChildren } from "@/lib/types";
import { getApiMessage } from "@/lib/utils";

type MediaEditModalProps = ModalPropsWithoutChildren & {
  media?: Media;
};

export function MediaEditModal({ media, ...props }: MediaEditModalProps) {
  const router = useRouter();
  const [isReplacing, setIsReplacing] = useState(false);

  const {
    reset,
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<MediaUpdateFormValues>({
    resolver: zodResolver(mediaUpdateSchema),
    defaultValues: mediaUpdateDefaultValues,
  });

  const { mutateAsync: updateMediaMutation } = useMutation({
    mutationFn: updateMedia,
  });

  const handleClose = () => {
    reset(mediaUpdateDefaultValues);
    setIsReplacing(false);
    props.onClose();
  };

  const onSubmit = async (payload: MediaUpdateFormValues) => {
    if (!media) {
      return;
    }

    const response = await updateMediaMutation({
      mediaId: media.mediaId,
      media: payload,
    });

    if (!response.success) {
      toast.error(getApiMessage(response));
      return;
    }
    handleClose();
    router.refresh();
    toast.success(getApiMessage(response));
  };

  useEffect(() => {
    if (media) {
      reset({ file: null, altText: media.altText ?? "" });
    }
  }, [media, reset]);

  return (
    <Modal {...props} onClose={handleClose} isDissmissable={!isSubmitting}>
      <ModalHeader title="Update Media" subtitle={media?.fileName} />
      <form className="min-w-0 space-y-6" onSubmit={handleSubmit(onSubmit)}>
        {isReplacing ? (
          <Controller
            name="file"
            control={control}
            render={({ field, fieldState }) => (
              <FileUpload
                label="New File"
                description={MEDIA_FILE_DESCRIPTION}
                accept={Object.values(MediaMimeType).join(",")}
                file={field.value ?? undefined}
                onFileChange={field.onChange}
                loading={isSubmitting}
                error={fieldState.error?.message}
              />
            )}
          />
        ) : (
          media && (
            <div className="relative">
              <MediaPreview
                media={media}
                className="h-auto max-h-64 w-full object-contain"
              />
              <Button
                type="button"
                variant="secondary"
                size="icon-sm"
                aria-label="Replace media"
                title="Replace media"
                className="absolute top-2 right-2"
                onClick={() => setIsReplacing(true)}
              >
                <RefreshCw />
              </Button>
            </div>
          )
        )}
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
            Save
          </Button>
        </DialogFooter>
      </form>
    </Modal>
  );
}
