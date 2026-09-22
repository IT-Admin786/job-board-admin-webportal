"use client";

import { Plus } from "lucide-react";
import { usePathname } from "next/navigation";

import { SearchBox } from "@/components/common/search-box";
import { Button } from "@/components/ui/button";

import { PATH_LABELS, PATHS } from "@/lib/constants";
import { cn, getPathLabelKeyFromPath } from "@/lib/utils";
import { PageHeading } from "./page-heading";

type TableHeaderProps = {
  subtitle?: string;
  onAdd?: () => void;
  onSearch?: (query: string) => void;
  searchPlaceholder?: string;
  children?: React.ReactNode;
  addLabel?: string;
  childrenContainerClassName?: string;
};

export function TableHeader({
  subtitle,
  onAdd,
  addLabel,
  children,
  onSearch,
  childrenContainerClassName,
}: TableHeaderProps) {
  const pathname = usePathname();
  const key = getPathLabelKeyFromPath(pathname);
  let title = "No Title";

  if (pathname !== PATHS.HOME && key !== "HOME") {
    title = PATH_LABELS[key];
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-end gap-4">
        <div>
          <PageHeading>{title}</PageHeading>
          {subtitle && <div className="text-muted-foreground">{subtitle}</div>}
        </div>

        {onAdd && (
          <Button className="font-semibold cursor-pointer" onClick={onAdd}>
            {addLabel || "Create"}
            <Plus className="size-4" />
          </Button>
        )}
      </div>
      <div
        className={cn(
          "flex justify-between items-end gap-4",
          childrenContainerClassName,
        )}
      >
        {onSearch && <SearchBox onSearch={onSearch} />}
        {children}
      </div>
    </div>
  );
}
