"use client";

import { EllipsisVertical, LucideIcon } from "lucide-react";
import * as React from "react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

import { ActionOption } from "@/lib/types";

interface ActionMenuProps {
  options: ActionOption[];
  icon?: LucideIcon;
  ariaLabel?: string;
  align?: "start" | "end";
  tooltip?: string;
}

interface ActionMenuTriggerProps extends React.ComponentProps<typeof Button> {
  icon: LucideIcon;
}

const ActionMenuTrigger = React.forwardRef<
  HTMLButtonElement,
  ActionMenuTriggerProps
>(({ icon: Icon, ...props }, ref) => (
  <DropdownMenuTrigger asChild>
    <Button ref={ref} variant="ghost" size="icon-sm" {...props}>
      <Icon className="size-4" />
    </Button>
  </DropdownMenuTrigger>
));
ActionMenuTrigger.displayName = "ActionMenuTrigger";

export function ActionMenu({
  options,
  icon = EllipsisVertical,
  ariaLabel = "Open actions menu",
  align = "end",
  tooltip,
}: ActionMenuProps) {
  return (
    <DropdownMenu>
      {tooltip ? (
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <ActionMenuTrigger icon={icon} aria-label={ariaLabel} />
            </TooltipTrigger>
            <TooltipContent>{tooltip}</TooltipContent>
          </Tooltip>
        </TooltipProvider>
      ) : (
        <ActionMenuTrigger icon={icon} aria-label={ariaLabel} />
      )}
      <DropdownMenuContent align={align}>
        {options.map((option) => (
          <DropdownMenuItem
            key={option.label}
            variant={option.variant}
            disabled={option.disabled}
            onClick={option.onClick}
            className="cursor-pointer"
          >
            {option.icon && <option.icon className="size-4" />}
            <span>{option.label}</span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
