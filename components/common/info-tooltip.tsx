import { Info } from "lucide-react";

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface InfoTooltipProps {
  content: React.ReactNode;
  ariaLabel?: string;
}

export function InfoTooltip({
  content,
  ariaLabel = "More information",
}: InfoTooltipProps) {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger
          asChild
          onPointerDown={(e) => e.preventDefault()}
          onClick={(e) => e.preventDefault()}
        >
          <button
            type="button"
            className="text-muted-foreground hover:text-foreground"
            aria-label={ariaLabel}
          >
            <Info size={16} />
          </button>
        </TooltipTrigger>
        <TooltipContent>{content}</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
