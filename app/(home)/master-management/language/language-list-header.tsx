"use client";

import { Plus } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

import { SearchBox } from "@/components/common/search-box";
import { Button } from "@/components/ui/button";

import LanguageModal from "./language-modal";

export const LanguageListHeader = () => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [isOpen, setIsOpen] = useState<boolean>(false);
  const handleClose = () => setIsOpen(false);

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
      <div className="flex justify-between gap-4 md:gap-6 pb-4 text-foreground">
        {/* Search box */}
        <SearchBox onSearch={handleSearch} />

        {/* New Add Button */}
        <Button
          size="sm"
          variant="default"
          className="font-semibold rounded-sm cursor-pointer"
          onClick={() => setIsOpen(true)}
        >
          Add Country
          <Plus className="size-4" />
        </Button>
      </div>

      {/* Add country modal */}
      <LanguageModal isOpen={isOpen} onClose={handleClose} />
    </>
  );
};
