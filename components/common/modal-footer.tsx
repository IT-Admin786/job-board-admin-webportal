import * as React from "react";

interface ModalFooterProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export const ModalFooter = ({
  children,
  className = "",
  ...props
}: ModalFooterProps) => {
  return (
    <div
      className={`flex items-center justify-end gap-2 pt-4 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};
