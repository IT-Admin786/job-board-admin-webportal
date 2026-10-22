"use client";

import { X } from "lucide-react";
import { useRef, useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

import { cn, joinKeywords, splitKeywords } from "@/lib/utils";

interface KeywordInputWithLabelProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  required?: boolean;
  error?: string;
  containerClassName?: string;
}

export function KeywordInputWithLabel({
  label,
  value,
  onChange,
  placeholder,
  disabled = false,
  required = false,
  error,
  containerClassName,
}: KeywordInputWithLabelProps) {
  const [draft, setDraft] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const keywords = splitKeywords(value);
  const trimmedDraft = draft.trim();

  const addKeyword = () => {
    if (!trimmedDraft) return;

    const existingKeywords = new Set(
      keywords.map((keyword) => keyword.toLowerCase()),
    );
    const newKeywords = splitKeywords(trimmedDraft).filter((keyword) => {
      const normalizedKeyword = keyword.toLowerCase();

      if (existingKeywords.has(normalizedKeyword)) return false;

      existingKeywords.add(normalizedKeyword);
      return true;
    });

    if (newKeywords.length > 0) {
      onChange(joinKeywords([...keywords, ...newKeywords]));
    }
    setDraft("");
  };

  const removeKeyword = (keywordToRemove: string) => {
    onChange(
      joinKeywords(keywords.filter((keyword) => keyword !== keywordToRemove)),
    );
    inputRef.current?.focus();
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      event.preventDefault();
      addKeyword();
      return;
    }

    if (event.key === "Backspace" && !draft && keywords.length > 0) {
      removeKeyword(keywords[keywords.length - 1]);
    }
  };

  return (
    <Field className={containerClassName}>
      <FieldLabel required={required} className="whitespace-nowrap">
        {label}
      </FieldLabel>
      <div>
        <div
          aria-invalid={Boolean(error)}
          onClick={() => inputRef.current?.focus()}
          className={cn(
            "flex min-h-10 w-full cursor-text flex-wrap items-center gap-1.5 rounded-lg border border-input bg-transparent px-3 py-2 transition-colors dark:bg-input/30",
            "focus-within:border-primary focus-within:ring-2 focus-within:ring-ring",
            "aria-invalid:border-destructive aria-invalid:ring-destructive/20",
            disabled && "cursor-not-allowed opacity-50",
          )}
        >
          {keywords.map((keyword) => (
            <Badge key={keyword} variant="secondary" className="h-6 pr-1">
              {keyword}
              <button
                type="button"
                aria-label={`Remove ${keyword}`}
                onClick={(event) => {
                  event.stopPropagation();
                  removeKeyword(keyword);
                }}
                disabled={disabled}
                className="rounded-full hover:text-ring"
              >
                <X className="size-3" />
              </button>
            </Badge>
          ))}
          <Input
            ref={inputRef}
            value={draft}
            placeholder={keywords.length === 0 ? placeholder : undefined}
            autoComplete="off"
            disabled={disabled}
            aria-label={label}
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={onKeyDown}
            onBlur={addKeyword}
            className="h-6 w-auto min-w-16 flex-1 border-0 bg-transparent p-0 focus-visible:ring-0 disabled:bg-transparent dark:bg-transparent dark:disabled:bg-transparent"
          />
        </div>
        {error && <FieldError className="mt-1">{error}</FieldError>}
      </div>
    </Field>
  );
}
