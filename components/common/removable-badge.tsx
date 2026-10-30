import { X } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface RemovableBadgeProps {
  label: string;
  onRemove: () => void;
  disabled?: boolean;
}

export function RemovableBadge({
  label,
  onRemove,
  disabled = false,
}: RemovableBadgeProps) {
  return (
    <Badge variant="secondary" className="h-6 pr-1">
      {label}
      <Button
        type="button"
        size="icon-sm"
        variant="ghost"
        aria-label={`Remove ${label}`}
        onClick={(event) => {
          event.stopPropagation();
          onRemove();
        }}
        disabled={disabled}
        className="rounded-full hover:text-ring"
      >
        <X className="size-3" />
      </Button>
    </Badge>
  );
}
