"use client";

import { Pencil, User, X } from "lucide-react";
import { useRef } from "react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";

import { cn } from "@/lib/utils";

interface AvatarImageInputProps {
  label?: string;
  value?: string;
  onChange: (value?: string) => void;
  onFileChange?: (file: File) => void;
  error?: string;
  disabled?: boolean;
  containerClassName?: string;
}

export function AvatarImageInput({
  label,
  value,
  onChange,
  onFileChange,
  error,
  disabled,
  containerClassName,
}: AvatarImageInputProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    if (onFileChange) {
      onFileChange(file);
      return;
    }

    const reader = new FileReader();
    reader.onload = () => onChange(reader.result as string);
    reader.readAsDataURL(file);
  };

  const handleRemove = () => {
    onChange(undefined);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <Field className={cn(containerClassName)}>
      {label && <FieldLabel>{label}</FieldLabel>}
      <div className="relative max-w-fit">
        <Avatar className="size-40">
          {value && <AvatarImage src={value} alt="Avatar" />}
          <AvatarFallback>
            <User className="size-8" />
          </AvatarFallback>
        </Avatar>
        <Button
          type="button"
          variant="outline"
          size="icon"
          disabled={disabled}
          aria-label="Edit avata"
          className="absolute bottom-0 right-0 z-10"
          onClick={() => fileInputRef.current?.click()}
        >
          <Pencil />
        </Button>

        {value && (
          <Button
            type="button"
            variant="outline"
            size="icon"
            disabled={disabled}
            aria-label="Remove avatar"
            onClick={handleRemove}
            className="absolute top-0 right-0 z-10"
          >
            <X />
          </Button>
        )}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="sr-only"
          disabled={disabled}
          onChange={handleFileChange}
        />
      </div>
      {error && <FieldError>{error}</FieldError>}
    </Field>
  );
}
