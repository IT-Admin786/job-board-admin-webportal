import { DialogTrigger } from "radix-ui/dialog";

import { Dialog, DialogContent } from "@/components/ui/dialog";

import { ModalProps } from "@/lib/types";

export const Modal = ({
  isOpen,
  onClose,
  children,
  trigger,
  isDissmissable,
  ...props
}: ModalProps) => {
  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open: boolean) => !open && onClose()}
      {...props}
    >
      {trigger && <DialogTrigger asChild>{trigger}</DialogTrigger>}
      <DialogContent
        isDissmissable={isDissmissable}
        className="max-w-4xl max-h-[90vh] overflow-y-auto bg-card text-foreground border-border"
      >
        {children}
      </DialogContent>
    </Dialog>
  );
};
