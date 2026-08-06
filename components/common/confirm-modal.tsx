"use client";

import { cva } from "class-variance-authority";
import type { VariantProps } from "class-variance-authority";
import { AlertTriangle } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog";

import { ModalPropsWithoutChildren } from "@/lib/types";
import { ModalHeader } from "./modal-header";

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
  onConfirm: () => void;
}

export const ConfirmModal = ({
  isOpen,
  onClose,
  trigger,
  isDissmissable = true,
  title,
  subtitle,
  variant = "default",
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  onConfirm,
}: ConfirmModalProps) => {
  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      {trigger && <DialogTrigger asChild>{trigger}</DialogTrigger>}
      <DialogContent isDissmissable={isDissmissable}>
        <ModalHeader
          title={
            <div className={confirmModalVariant({ variant })}>
              <AlertTriangle className="size-5" />
              {title}
            </div>
          }
          subtitle={subtitle}
        />

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            {cancelLabel}
          </Button>
          <Button variant={variant} onClick={onConfirm}>
            {confirmLabel}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
