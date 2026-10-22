"use client";

import { FileText, RefreshCw, Upload, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useId, useMemo, useRef } from "react";

import { Button } from "@/components/ui/button";
import { Field, FieldError } from "@/components/ui/field";
import { Spinner } from "@/components/ui/spinner";

import { cn } from "@/lib/utils";

interface FileUploadProps {
  label: string;
  description?: string;
  file?: File;
  fileName?: string;
  imagePreview?: boolean;
  previewUrl?: string;
  accept?: string;
  required?: boolean;
  loading?: boolean;
  error?: string;
  containerClassName?: string;
  onFileChange?: (file: File | null) => void;
}

export function FileUpload({
  label,
  description,
  accept,
  required = false,
  loading = false,
  error,
  containerClassName,
  file,
  fileName,
  imagePreview = false,
  previewUrl,
  onFileChange,
}: FileUploadProps) {
  const displayName = file?.name ?? fileName;
  const filePreviewUrl = useMemo(
    () =>
      imagePreview && file?.type.startsWith("image/")
        ? URL.createObjectURL(file)
        : undefined,
    [file, imagePreview],
  );
  const previewSrc = imagePreview
    ? (filePreviewUrl ?? (fileName ? previewUrl : undefined))
    : undefined;

  useEffect(
    () => () => {
      if (filePreviewUrl) {
        URL.revokeObjectURL(filePreviewUrl);
      }
    },
    [filePreviewUrl],
  );
  const inputId = useId();
  const errorId = useId();
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFiles = (files: FileList | null) => {
    const nextFile = files?.[0] ?? null;
    onFileChange?.(nextFile);
  };

  const handleReplace = () => {
    inputRef.current?.click();
  };

  const handleRemove = () => {
    onFileChange?.(null);
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  return (
    <Field className={containerClassName} aria-busy={loading}>
      {previewSrc && displayName ? (
        <div
          className={cn(
            "group relative overflow-hidden rounded-lg border border-input bg-muted",
            error && "border-destructive",
          )}
        >
          <Image
            src={previewSrc}
            alt={displayName}
            width={0}
            height={0}
            unoptimized
            className="h-auto w-full"
          />
          <div className="absolute top-2 right-2 flex gap-1">
            <Button
              type="button"
              variant="secondary"
              size="icon-sm"
              aria-label={`Replace ${displayName}`}
              loading={loading}
              onClick={handleReplace}
            >
              {loading ? null : <RefreshCw className="size-4" />}
            </Button>
            {!required && !loading && (
              <Button
                type="button"
                variant="secondary"
                size="icon-sm"
                aria-label={`Remove ${displayName}`}
                onClick={handleRemove}
              >
                <X className="size-4" />
              </Button>
            )}
          </div>
        </div>
      ) : displayName ? (
        <div
          className={cn(
            "flex items-center justify-between gap-3 rounded-lg border border-input bg-card px-3 py-2.5",
            error && "border-destructive",
          )}
        >
          <span className="flex min-w-0 items-center gap-2 truncate text-sm text-foreground">
            <FileText className="size-4 shrink-0 text-muted-foreground" />
            <span className="truncate">{displayName}</span>
          </span>
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label={`${required ? "Replace" : "Remove"} ${displayName}`}
            loading={loading}
            onClick={required ? handleReplace : handleRemove}
          >
            {loading ? null : required ? (
              <RefreshCw className="size-4" />
            ) : (
              <X className="size-4" />
            )}
          </Button>
        </div>
      ) : (
        <label
          htmlFor={inputId}
          className={cn(
            "flex cursor-pointer flex-col items-center gap-2 rounded-lg border border-dashed border-input bg-muted px-4 py-8 text-center transition hover:border-primary",
            error && "border-destructive hover:border-destructive",
            loading && "pointer-events-none cursor-wait opacity-60",
          )}
        >
          {loading ? (
            <Spinner className="size-6 text-primary" />
          ) : (
            <Upload className="size-6 text-primary" />
          )}
          <span className="text-sm font-semibold text-foreground">
            {label}
            {required ? (
              <span className="text-destructive" aria-hidden="true">
                {" "}
                *
              </span>
            ) : (
              " (Optional)"
            )}
          </span>
          {description ? (
            <span className="text-xs text-muted-foreground">{description}</span>
          ) : null}
        </label>
      )}

      <input
        ref={inputRef}
        id={inputId}
        type="file"
        accept={accept}
        disabled={loading}
        aria-label={label}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={error ? errorId : undefined}
        className="sr-only"
        onChange={(event) => handleFiles(event.target.files)}
      />

      {error && <FieldError id={errorId}>{error}</FieldError>}
    </Field>
  );
}
