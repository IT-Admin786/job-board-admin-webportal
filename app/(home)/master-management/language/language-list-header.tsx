"use client";

import { Plus } from "lucide-react";
import { useState } from "react";

import { SearchBox } from "@/components/common/search-box";
import { Button } from "@/components/ui/button";

import { useQueryParams } from "@/hooks/use-search-params";
import LanguageModal from "./language-modal";

export const LanguageListHeader = () => {
  const { setParams } = useQueryParams();

  const [isOpen, setIsOpen] = useState<boolean>(false);
  const handleClose = () => setIsOpen(false);

  return (
    <>
      <div className="flex justify-between gap-4 md:gap-6 pb-4 text-foreground">
        {/* Search box */}
        <SearchBox onSearch={(query) => setParams({ search: query })} />

        {/* New Add Button */}
        <Button
          size="sm"
          variant="default"
          className="font-semibold rounded-sm cursor-pointer"
          onClick={() => setIsOpen(true)}
        >
          Add Language
          <Plus className="size-4" />
        </Button>
      </div>

      {/* Add country modal */}
      <LanguageModal isOpen={isOpen} onClose={handleClose} />
    </>
  );
};
