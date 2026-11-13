"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { ConfirmModal } from "@/components/common";
import { Button } from "@/components/ui/button";

import { PATHS } from "@/lib/constants";
import {
  EmailTemplateConfirmAction,
  EmailTemplateConfirmConfig,
  EmailTemplateFormActionsProps,
} from "@/lib/types/template-management/email-template";

export function EmailTemplateFormActions({
  isEdit,
  isSubmitting,
  onValidate,
  onSave,
}: EmailTemplateFormActionsProps) {
  const router = useRouter();
  const [confirmConfig, setConfirmConfig] =
    useState<EmailTemplateConfirmConfig | null>(null);
  const [isActionLoading, setIsActionLoading] = useState(false);
  const isBusy = isSubmitting || isActionLoading;
  const { action, ...confirmModalProps } = confirmConfig ?? {};

  const handleConfirmProceed = async (action?: EmailTemplateConfirmAction) => {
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
      isEdit
        ? {
            title: "Update Email Template",
            subtitle:
              "Are you sure you want to save these changes? Emails sent after this will use the updated template.",
            confirmLabel: "Update",
            action: onSave,
          }
        : {
            title: "Create Email Template",
            subtitle: "Are you sure you want to create this email template?",
            confirmLabel: "Create",
            action: onSave,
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
      action: () => router.push(PATHS.TEMPLATE_MANAGEMENT.EMAIL_TEMPLATES),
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
          {isEdit ? "Update" : "Create"}
        </Button>
      </footer>
      <ConfirmModal
        title=""
        {...confirmModalProps}
        isOpen={confirmConfig !== null}
        onClose={() => setConfirmConfig(null)}
        isLoading={isActionLoading}
        onConfirm={() => handleConfirmProceed(action)}
      />
    </>
  );
}
