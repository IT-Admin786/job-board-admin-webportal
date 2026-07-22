type ModalTitleProps = {
  children: React.ReactNode;
  className?: string;
};

const ModalTitle = ({ children, className }: ModalTitleProps) => {
  return (
    <h2 className={className ?? "text-2xl font-bold text-center"}>
      {children}
    </h2>
  );
};

export { ModalTitle };
