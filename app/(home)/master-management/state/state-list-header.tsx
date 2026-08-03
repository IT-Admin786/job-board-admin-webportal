"use client";

import { Plus } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

import { SearchBox } from "@/components/common/search-box";
import { Button } from "@/components/ui/button";
import { StateModal } from "@/app/(home)/master-management/state/state-modal";

const StateListHeader = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const handleClose = () => setIsOpen(false);

  const router = useRouter();
  const searchParams = useSearchParams();

  const handleSearch = (query: string) => {
    const params = new URLSearchParams(searchParams);
    if (query) {
      params.set("search", query);
    } else {
      params.delete("search");
    }

    router.replace(`?${params.toString()}`);
  };

  return (
    <>
      <div className="p-4 md:p-8 text-foreground bg-background">
        <div className="flex justify-between gap-4 md:gap-6 p-4 md:p-8 text-foreground">
          <SearchBox onSearch={handleSearch} />

          <Button
            size="sm"
            variant="default"
            className="font-semibold rounded-sm cursor-pointer"
            onClick={() => setIsOpen(true)}
          >
            Add State
            <Plus className="size-4" />
          </Button>
        </div>
      </div>
      <StateModal isOpen={isOpen} onClose={handleClose} />
    </>
  );
};

export { StateListHeader };
