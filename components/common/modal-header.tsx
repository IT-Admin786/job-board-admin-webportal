import {
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type ModalHeaderProps = {
  title: string;
  subtitle?: string;
};
const ModalHeader = ({ title, subtitle }: ModalHeaderProps) => {
  return (
    <DialogHeader>
      <DialogTitle>{title}</DialogTitle>
      {subtitle && <DialogDescription>{subtitle}</DialogDescription>}
    </DialogHeader>
  );
};

export { ModalHeader };
