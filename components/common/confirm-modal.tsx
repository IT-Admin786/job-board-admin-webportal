"use client";

import { cva } from "class-variance-authority";
import type { VariantProps } from "class-variance-authority";
import { AlertTriangle } from "lucide-react";

import { ModalHeader } from "@/components/common/modal-header";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog";

import { ModalPropsWithoutChildren } from "@/lib/types";

const confirmModalVariant = cva("flex items-center gap-2", {
  variants: {
    variant: {
      default: "",
      destructive: "text-destructive",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

export interface ConfirmModalProps
  extends ModalPropsWithoutChildren, VariantProps<typeof confirmModalVariant> {
  title: string;
  subtitle?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  secondaryLabel?: string;
  showCancel?: boolean;
  onConfirm: () => void;
  onSecondaryConfirm?: () => void;
  onCancel?: () => void;
  isLoading?: boolean;
  children?: React.ReactNode;
}

export const ConfirmModal = ({
  isOpen,
  onClose,
  trigger,
  title,
  subtitle,
  variant = "default",
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  secondaryLabel,
  showCancel = true,
  isLoading,
  onConfirm,
  onSecondaryConfirm,
  onCancel = onClose,
  children,
}: ConfirmModalProps) => {
  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => !open && !isLoading && onClose()}
      disablePointerDismissal={Boolean(isLoading)}
    >
      {trigger && <DialogTrigger render={trigger} />}
      <DialogContent isDissmissable={!isLoading}>
        <ModalHeader
          title={
            <div className={confirmModalVariant({ variant })}>
              <AlertTriangle className="size-5" />
              {title}
            </div>
          }
          subtitle={subtitle}
        />

        {children}

        <DialogFooter>
          {showCancel && (
            <Button loading={isLoading} variant="outline" onClick={onCancel}>
              {cancelLabel}
            </Button>
          )}
          {secondaryLabel && onSecondaryConfirm && (
            <Button
              loading={isLoading}
              variant="outline"
              onClick={onSecondaryConfirm}
            >
              {secondaryLabel}
            </Button>
          )}
          <Button variant={variant} loading={isLoading} onClick={onConfirm}>
            {confirmLabel}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
