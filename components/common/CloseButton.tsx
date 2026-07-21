import { X } from "lucide-react";
import React from "react";

import { Button } from "./Button";

type CloseButtonProps = {
  onClick: () => void;
  className?: string;
};

const CloseButton = ({ onClick, className }: CloseButtonProps) => {
  return (
    <>
      <Button
        type="button"
        onClick={onClick}
        className={className}
        aria-label="Close modal"
      >
        <X className="size-5" />
      </Button>
    </>
  );
};

export default CloseButton;
