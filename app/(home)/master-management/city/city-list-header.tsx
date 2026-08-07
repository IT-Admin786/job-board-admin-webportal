"use client";

import { Plus } from "lucide-react";
import { useState } from "react";

import { SearchBox } from "@/components/common/search-box";
import { Button } from "@/components/ui/button";
import { CitiesModal } from "@/app/(home)/master-management/city/city-modal";

import { useQueryParams } from "@/hooks/use-search-params";

export function CitiesListHeader() {
  const { setParams } = useQueryParams();

  const [isOpen, setIsOpen] = useState<boolean>(false);
  const handleClose = () => setIsOpen(false);

  return (
    <>
      <div className="p-4 md:p-8 text-foreground bg-background">
        <div className="flex justify-between gap-4 md:gap-6 pb-4 text-foreground">
          <SearchBox onSearch={(query) => setParams({ search: query })} />
          <Button
            size="sm"
            variant="default"
            className="font-semibold rounded-sm cursor-pointer"
            onClick={() => setIsOpen(true)}
          >
            Add Cities
            <Plus className="size-4" />
          </Button>
        </div>
      </div>
      <CitiesModal isOpen={isOpen} onClose={handleClose} />
    </>
  );
}
