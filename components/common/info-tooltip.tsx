"use client";

import { Info } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface InfoTooltipProps {
  label: string;
  content: React.ReactNode;
  side?: React.ComponentProps<typeof TooltipContent>["side"];
}

export function InfoTooltip({
  label,
  content,
  side = "top",
}: InfoTooltipProps) {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            type="button"
            variant="ghost"
            size="icon-xs"
            aria-label={label}
            className="text-muted-foreground"
          >
            <Info className="size-4" />
          </Button>
        </TooltipTrigger>
        <TooltipContent side={side} className="max-w-sm">
          {content}
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
