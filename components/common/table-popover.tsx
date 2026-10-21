import * as Popover from "@radix-ui/react-popover";
import { ChevronDown, LucideIcon } from "lucide-react";
import { useState } from "react";

import { cn } from "@/lib/utils";

type TablePopoverProps = {
  trigger: React.ReactNode;
  children: React.ReactNode;
};

export function TablePopover({ trigger, children }: TablePopoverProps) {
  const [open, setOpen] = useState<boolean>(false);

  return (
    <Popover.Root open={open} onOpenChange={setOpen}>
      <Popover.Trigger asChild>
        <div className="flex items-center gap-2 cursor-pointer">
          <div className="line-clamp-3">{trigger}</div>
          <div className="min-w-4">
            <ChevronDown
              className={cn(
                "size-4 transition",
                open ? "rotate-180" : "rotate-0",
              )}
            />
          </div>
        </div>
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Content
          align="start"
          sideOffset={8}
          className="rounded-lg bg-background text-foreground p-4 border outline-0 shadow-tooltip max-w-lg"
        >
          {children}
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}

type TablePopoverListProps = {
  children:
    | React.ReactElement<typeof TablePopoverListItem>
    | React.ReactElement<typeof TablePopoverListItem>[];
};

export function TablePopoverList({ children }: TablePopoverListProps) {
  return <ul className="list-none p-0 space-y-2">{children}</ul>;
}

type TablePopoverListItemProps = {
  children: React.ReactNode;
  Icon?: LucideIcon;
};

export function TablePopoverListItem({
  children,
  Icon,
}: TablePopoverListItemProps) {
  return (
    <li className="flex gap-2 items-center">
      {Icon ? (
        <Icon className="size-4" />
      ) : (
        <span className="h-1.5 w-1.5 transform rotate-45 bg-primary block"></span>
      )}
      <span className="truncate">{children}</span>
    </li>
  );
}
