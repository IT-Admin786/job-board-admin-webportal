"use client";

import { Plus } from "lucide-react";
import { usePathname } from "next/navigation";

import { SearchBox } from "@/components/common/search-box";
import { Button } from "@/components/ui/button";

import { PATH_LABELS, PATHS } from "@/lib/constants";
import { cn, getPathLabelKeyFromPath } from "@/lib/utils";
import { PageHeading } from "./page-heading";

type TableHeaderProps = {
  title?: string;
  subtitle?: string;
  onAdd?: () => void;
  onSearch?: (query: string) => void;
  searchPlaceholder?: string;
  children?: React.ReactNode;
  addLabel?: string;
  actions?: React.ReactNode;
  childrenContainerClassName?: string;
};

export function TableHeader({
  title,
  subtitle,
  onAdd,
  addLabel,
  actions,
  children,
  onSearch,
  childrenContainerClassName,
}: TableHeaderProps) {
  const pathname = usePathname();
  const key = getPathLabelKeyFromPath(pathname);
  let pathTitle = "No Title";

  if (pathname !== PATHS.HOME && key !== "HOME") {
    pathTitle = PATH_LABELS[key];
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-end gap-4">
        <div>
          <PageHeading>{title ?? pathTitle}</PageHeading>
          {subtitle && <div className="text-muted-foreground">{subtitle}</div>}
        </div>

        <div className="flex flex-wrap items-center justify-end gap-2">
          {actions}
          {onAdd && (
            <Button className="font-semibold cursor-pointer" onClick={onAdd}>
              {addLabel || "Create"}
              <Plus className="size-4" />
            </Button>
          )}
        </div>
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
