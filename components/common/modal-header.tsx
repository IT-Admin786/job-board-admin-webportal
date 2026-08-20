import {
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type ModalHeaderProps = {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
} & Omit<React.ComponentProps<typeof DialogHeader>, "title">;
export const ModalHeader = ({
  title,
  subtitle,
  ...props
}: ModalHeaderProps) => {
  return (
    <DialogHeader {...props}>
      <DialogTitle className="max-w-9/10">{title}</DialogTitle>
      {subtitle && <DialogDescription>{subtitle}</DialogDescription>}
    </DialogHeader>
  );
};
