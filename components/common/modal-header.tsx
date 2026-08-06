import {
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type ModalHeaderProps = {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
};
export const ModalHeader = ({ title, subtitle }: ModalHeaderProps) => {
  return (
    <DialogHeader>
      <DialogTitle className="max-w-9/10">{title}</DialogTitle>
      {subtitle && <DialogDescription>{subtitle}</DialogDescription>}
    </DialogHeader>
  );
};
