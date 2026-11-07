"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { ConfirmModal } from "@/components/common";
import { Button } from "@/components/ui/button";

import { PATHS } from "@/lib/constants";
import {
  BLOG_DISCARD_CONFIRMATION,
  BLOG_SAVE_CONFIRMATION,
  BLOG_UPDATE_CONFIRMATION,
} from "@/lib/constants/blog-management";
import {
  BlogConfirmAction,
  BlogConfirmConfig,
  BlogFormActionsProps,
  BlogStatus,
} from "@/lib/types/blog-management";

export function BlogFormActions({
  isPublishedBlog,
  isSubmitting,
  onValidate,
  onSave,
}: BlogFormActionsProps) {
  const router = useRouter();
  const [confirmConfig, setConfirmConfig] = useState<BlogConfirmConfig | null>(
    null,
  );
  const [isActionLoading, setIsActionLoading] = useState(false);
  const isBusy = isSubmitting || isActionLoading;

  const handleConfirmProceed = async (action?: BlogConfirmAction) => {
    if (!action || isActionLoading) return;

    setIsActionLoading(true);
    try {
      await action();
    } finally {
      setIsActionLoading(false);
      setConfirmConfig(null);
    }
  };

  const openSaveConfirmation = () => {
    setConfirmConfig(
      isPublishedBlog
        ? {
            ...BLOG_UPDATE_CONFIRMATION,
            action: () => onSave(BlogStatus.PUBLISHED),
          }
        : {
            ...BLOG_SAVE_CONFIRMATION,
            showCancel: false,
            action: () => onSave(BlogStatus.PUBLISHED),
            secondaryAction: () => onSave(BlogStatus.DRAFT),
          },
    );
  };

  const handleCancel = () => {
    setConfirmConfig({
      ...BLOG_DISCARD_CONFIRMATION,
      variant: "destructive",
      action: () => router.push(PATHS.BLOG_MANAGEMENT.BLOGS),
    });
  };

  return (
    <>
      <footer className="flex justify-end gap-2 mt-4">
        <Button
          type="button"
          variant="outline"
          disabled={isBusy}
          onClick={handleCancel}
        >
          Cancel
        </Button>
        <Button
          type="button"
          loading={isBusy}
          onClick={onValidate(openSaveConfirmation)}
        >
          {isPublishedBlog ? "Save Changes" : "Save"}
        </Button>
      </footer>
      <ConfirmModal
        isOpen={confirmConfig !== null}
        onClose={() => setConfirmConfig(null)}
        title={confirmConfig?.title ?? ""}
        subtitle={confirmConfig?.subtitle}
        confirmLabel={confirmConfig?.confirmLabel}
        cancelLabel={confirmConfig?.cancelLabel}
        secondaryLabel={confirmConfig?.secondaryLabel}
        showCancel={confirmConfig?.showCancel}
        variant={confirmConfig?.variant}
        isLoading={isActionLoading}
        onConfirm={() => handleConfirmProceed(confirmConfig?.action)}
        onSecondaryConfirm={() =>
          handleConfirmProceed(confirmConfig?.secondaryAction)
        }
      />
    </>
  );
}
