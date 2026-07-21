"use client";

import { Plus } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/common/Button";
import { Modal } from "@/components/common/Modal";
import { Input } from "@/components/ui/input";

import CountryDetails from "./CountryDetails";
const CountryList = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const handleClose = () => setIsOpen(false);
  return (
    <>
      <div className="p-4 md:p-8 text-foreground bg-background">
        <div className="flex justify-between gap-4 md:gap-6 p-4 md:p-8 text-foreground">
          <Input type="text" placeholder="Country Name" className="w-1/2 p-5" />
          <Button
            className="text-md font-semibold bg-foreground !text-card hover:bg-foreground rounded-sm"
            onClick={() => setIsOpen(true)}
            endIcon={Plus}
          >
            Add Country
          </Button>
        </div>
      </div>
      <Modal isOpen={isOpen} onClose={handleClose}>
        <CountryDetails onClose={handleClose} />
      </Modal>
    </>
  );
};

export default CountryList;
