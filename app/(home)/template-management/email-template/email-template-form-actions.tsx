"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { ConfirmModal } from "@/components/common";
import { Button } from "@/components/ui/button";

import { PATHS } from "@/lib/constants";
import { EmailTemplateFormActionsProps } from "@/lib/types/template-management/email-template";

export function EmailTemplateFormActions({
  isEdit,
  isSubmitting,
  onValidate,
  onSave,
}: EmailTemplateFormActionsProps) {
  const router = useRouter();
  const [isSaveConfirmOpen, setIsSaveConfirmOpen] = useState(false);
  const [isDiscardConfirmOpen, setIsDiscardConfirmOpen] = useState(false);

  const onSaveConfirm = async () => {
    await onSave();
    setIsSaveConfirmOpen(false);
  };

  return (
    <>
      <footer className="flex justify-end gap-2 mt-4">
        <Button
          type="button"
          variant="outline"
          disabled={isSubmitting}
          onClick={() => setIsDiscardConfirmOpen(true)}
        >
          Cancel
        </Button>
        <Button
          type="button"
          loading={isSubmitting}
          onClick={onValidate(() => setIsSaveConfirmOpen(true))}
        >
          {isEdit ? "Update" : "Create"}
        </Button>
      </footer>

      <ConfirmModal
        title={isEdit ? "Update Email Template" : "Create Email Template"}
        subtitle={
          isEdit
            ? "Are you sure you want to save these changes? Emails sent after this will use the updated template."
            : "Are you sure you want to create this email template?"
        }
        confirmLabel={isEdit ? "Update" : "Create"}
        isOpen={isSaveConfirmOpen}
        onClose={() => setIsSaveConfirmOpen(false)}
        onConfirm={onSaveConfirm}
        isLoading={isSubmitting}
      />

      <ConfirmModal
        title="Discard Changes"
        subtitle="Are you sure you want to discard changes? Any unsaved changes will be lost."
        confirmLabel="Discard"
        cancelLabel="Keep Editing"
        variant="destructive"
        isOpen={isDiscardConfirmOpen}
        onClose={() => setIsDiscardConfirmOpen(false)}
        onConfirm={() => router.push(PATHS.TEMPLATE_MANAGEMENT.EMAIL_TEMPLATES)}
      />
    </>
  );
}
