"use client";

import { Search, X } from "lucide-react";
import * as React from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";

import { cn } from "@/lib/utils";
import { useDebounce } from "@/hooks/use-debounce";

interface SearchBoxProps {
  placeholder?: string;
  onSearch: (query: string) => void;
  debounceMs?: number;
  isLoading?: boolean;
  className?: string;
}

export function SearchBox({
  placeholder = "Search...",
  onSearch,
  debounceMs = 400,
  isLoading = false,
  className,
}: SearchBoxProps) {
  const [query, setQuery] = React.useState("");
  const debouncedQuery = useDebounce({
    value: query,
    delay: debounceMs,
  });

  // Keep a ref to the latest onSearch so the effect below
  // doesn't need it as a dependency, but always calls the current version.
  const onSearchRef = React.useRef(onSearch);
  React.useEffect(() => {
    onSearchRef.current = onSearch;
  }, [onSearch]);

  // Fire onSearch whenever the debounced value changes
  React.useEffect(() => {
    onSearchRef.current(debouncedQuery);
  }, [debouncedQuery]);

  const handleClear = () => {
    setQuery("");
  };

  return (
    <div className={cn("relative w-full max-w-sm", className)}>
      <Search className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground pointer-events-none" />

      <Input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={placeholder}
        className="pl-8 pr-8"
        aria-label="Search"
      />

      <div className="absolute right-1 top-1/2 -translate-y-1/2 flex items-center">
        {isLoading ? (
          <Spinner />
        ) : (
          query && (
            <Button
              variant="ghost"
              size="icon-xs"
              onClick={handleClear}
              aria-label="Clear search"
            >
              <X className="size-3.5" />
            </Button>
          )
        )}
      </div>
    </div>
  );
}
