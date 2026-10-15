import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";

import { ModalProps } from "@/lib/types";
import { cn } from "@/lib/utils";

export const Modal = ({
  isOpen,
  onClose,
  children,
  trigger,
  isDissmissable,
  className,
  ...props
}: ModalProps) => {
  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open: boolean) => !open && onClose()}
      disablePointerDismissal={isDissmissable === false}
      {...props}
    >
      {trigger && <DialogTrigger render={trigger} />}
      <DialogContent
        isDissmissable={isDissmissable}
        className={cn(
          "max-w-4xl max-h-[90vh] overflow-y-auto bg-card text-foreground border-border",
          className,
        )}
      >
        {children}
      </DialogContent>
    </Dialog>
  );
};
