"use client";

import { Plus } from "lucide-react";
import { useState } from "react";

import { Modal } from "@/components/common/Modal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import { CountryModal } from "./country-modal";
const CountryList = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const handleClose = () => setIsOpen(false);
  return (
    <>
      <div className="p-4 md:p-8 text-foreground bg-background">
        <div className="flex justify-between gap-4 md:gap-6 p-4 md:p-8 text-foreground">
          <Input type="text" placeholder="Country Name" className="w-1/2 p-5" />
          <Button
            className="text-xs p-2 font-semibold bg-foreground !text-card hover:bg-foreground rounded-sm"
            onClick={() => setIsOpen(true)}
          >
            Add Country
            <Plus className="size-4" />
          </Button>
        </div>
      </div>
      <Modal isOpen={isOpen} onClose={handleClose}>
        <CountryModal onClose={handleClose} />
      </Modal>
    </>
  );
};

export { CountryList };
