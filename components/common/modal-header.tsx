type ModalHeaderProps = {
  title: string;
  subtitle?: string;
};
const ModalHeader = ({ title, subtitle }: ModalHeaderProps) => {
  return (
    <div className="flex flex-col gap-1">
      <h2 className="text-lg font-semibold">{title}</h2>
      {subtitle && <p className="text-sm text-muted-foreground">{subtitle}</p>}
    </div>
  );
};

export { ModalHeader };
