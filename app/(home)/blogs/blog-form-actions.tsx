"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { ConfirmModal } from "@/components/common";
import { Button } from "@/components/ui/button";

import { PATHS } from "@/lib/constants";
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
  const { action, secondaryAction, ...confirmModalProps } = confirmConfig ?? {};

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
            title: "Save Changes",
            subtitle:
              "Are you sure you want to save these changes? They will be visible on the published blog.",
            confirmLabel: "Save Changes",
            action: () => onSave(BlogStatus.PUBLISHED),
          }
        : {
            title: "Save Blog",
            subtitle:
              "Do you want to publish this blog now or save it as a draft? Drafts are not visible to readers.",
            confirmLabel: "Save and Publish",
            secondaryLabel: "Save as Draft",
            showCancel: false,
            action: () => onSave(BlogStatus.PUBLISHED),
            secondaryAction: () => onSave(BlogStatus.DRAFT),
          },
    );
  };

  const handleCancel = () => {
    setConfirmConfig({
      title: "Discard Changes",
      subtitle:
        "Are you sure you want to discard changes? Any unsaved changes will be lost.",
      confirmLabel: "Discard",
      cancelLabel: "Keep Editing",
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
        title=""
        {...confirmModalProps}
        isOpen={confirmConfig !== null}
        onClose={() => setConfirmConfig(null)}
        isLoading={isActionLoading}
        onConfirm={() => handleConfirmProceed(action)}
        onSecondaryConfirm={() => handleConfirmProceed(secondaryAction)}
      />
    </>
  );
}
