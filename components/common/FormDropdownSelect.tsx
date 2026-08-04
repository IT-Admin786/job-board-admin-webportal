import { ChevronDownIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Label } from "@/components/ui/label";

import { cn } from "@/lib/utils";

export interface OptionItem {
  id: string | number;
  label: string;
}

export interface FormDropdownSelectProps {
  label: string;
  value?: string | number;
  onChange: (value: string) => void;
  options: OptionItem[];
  isLoading?: boolean;
  isRequired?: boolean;
  placeholder?: string;
  loadingText?: string;
  emptyText?: string;
  errorMessage?: string;
  className?: string;
}

export const FormDropdownSelect = ({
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
}: FormDropdownSelectProps) => {
  // Find selected option for display label
  const selectedOption = options.find(
    (item) => String(item.id) === String(value),
  );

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
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              type="button"
              variant="outline"
              disabled={isLoading}
              className={cn(
                "w-full justify-between border-input bg-transparent font-normal",
                !selectedOption && "text-muted-foreground",
              )}
            >
              {isLoading ? loadingText : (selectedOption?.label ?? placeholder)}
              <ChevronDownIcon className="size-4 opacity-50" />
            </Button>
          </DropdownMenuTrigger>

          <DropdownMenuContent className="w-[var(--radix-dropdown-menu-trigger-width)] max-h-60 overflow-y-auto">
            {options.length === 0 ? (
              <p className="px-1.5 py-1 text-sm text-muted-foreground">
                {emptyText}
              </p>
            ) : (
              <DropdownMenuRadioGroup
                value={value !== undefined ? String(value) : ""}
                onValueChange={onChange}
              >
                {options.map((item) => (
                  <DropdownMenuRadioItem
                    key={item.id}
                    value={String(item.id)}
                    className="cursor-pointer"
                  >
                    {item.label}
                  </DropdownMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
            )}
          </DropdownMenuContent>
        </DropdownMenu>

        {errorMessage && <p className="text-xs text-red-500">{errorMessage}</p>}
      </div>
    </div>
  );
};
