"use client";

import { Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { FieldError } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

import { JOB_SCREENING_OPTION_MAX_LENGTH } from "@/lib/constants/jobs-and-applications";
import { cn } from "@/lib/utils";

interface JobScreeningOptionRowProps {
  index: number;
  option: string;
  isChecked: boolean;
  canRemove: boolean;
  isReadOnly?: boolean;
  error?: string;
  onOptionChange: (value: string) => void;
  onCheckedChange?: (isChecked: boolean) => void;
  onRemove: () => void;
}

export function JobScreeningOptionRow({
  index,
  option,
  isChecked,
  canRemove,
  isReadOnly,
  error,
  onOptionChange,
  onCheckedChange,
  onRemove,
}: JobScreeningOptionRowProps) {
  const optionNumber = index + 1;

  return (
    <li className="space-y-1">
      <div className="flex items-center gap-2">
        {onCheckedChange && (
          <Checkbox
            checked={isChecked}
            onCheckedChange={(checked) => onCheckedChange(checked === true)}
            disabled={!option.trim()}
            aria-label={`Mark option ${optionNumber} as an ideal answer`}
          />
        )}

        <Input
          value={option}
          onChange={(e) => onOptionChange(e.target.value)}
          placeholder={`Option ${optionNumber}`}
          maxLength={JOB_SCREENING_OPTION_MAX_LENGTH}
          autoComplete="off"
          readOnly={isReadOnly}
          aria-invalid={Boolean(error)}
        />
        {!isReadOnly && (
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            className="text-muted-foreground hover:text-destructive"
            onClick={onRemove}
            disabled={!canRemove}
            aria-label={`Remove option ${optionNumber}`}
          >
            <Trash2 size={14} />
          </Button>
        )}
      </div>

      {error && (
        <FieldError className={cn(onCheckedChange && "ml-6")}>
          {error}
        </FieldError>
      )}
    </li>
  );
}
