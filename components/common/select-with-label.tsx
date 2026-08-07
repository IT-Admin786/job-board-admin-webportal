import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { cn } from "@/lib/utils";

export interface SelectOption {
  id: string | number;
  label: string;
}

export interface SelectWithLabelProps {
  label: string;
  value?: string | number;
  onChange: (value: string) => void;
  options: SelectOption[];
  isLoading?: boolean;
  isRequired?: boolean;
  placeholder?: string;
  loadingText?: string;
  emptyText?: string;
  errorMessage?: string;
  className?: string;
}

export const SelectWithLabel = ({
  label,
  value,
  onChange,
  options,
  isLoading = false,
  isRequired = false,
  placeholder = "Select option",
  loadingText = "Loading...",
  emptyText = "No options found",
  errorMessage,
  className,
}: SelectWithLabelProps) => {
  return (
    <div
      className={cn(
        "grid grid-cols-6 gap-2 items-center justify-center",
        className,
      )}
    >
      <Label
        required={isRequired}
        className="col-span-2 whitespace-nowrap text-md font-semibold"
      >
        {label}
      </Label>

      <div className="flex flex-col w-full gap-1 col-span-4">
        <Select
          value={value !== undefined ? String(value) : ""}
          onValueChange={onChange}
          disabled={isLoading}
        >
          <SelectTrigger className="w-full">
            <SelectValue placeholder={isLoading ? loadingText : placeholder} />
          </SelectTrigger>
          <SelectContent>
            {options.length === 0 ? (
              <p className="px-1.5 py-1 text-sm text-muted-foreground">
                {emptyText}
              </p>
            ) : (
              options.map((option) => (
                <SelectItem key={option.id} value={String(option.id)}>
                  {option.label}
                </SelectItem>
              ))
            )}
          </SelectContent>
        </Select>

        {errorMessage && <p className="text-xs text-red-500">{errorMessage}</p>}
      </div>
    </div>
  );
};
