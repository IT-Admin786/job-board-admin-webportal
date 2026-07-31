"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ChevronDownIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";

import InputWithLabel from "@/components/common/input-with-label";
import { Modal } from "@/components/common/modal";
import { ModalHeader } from "@/components/common/modal-header";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Label } from "@/components/ui/label";

import { getCountries } from "@/lib/api/master-management/countries";
import { createState } from "@/lib/api/master-management/states";
import { CountriesData } from "@/lib/schemas/master-management/country";
import {
  stateDefaultValues,
  StateFormValues,
  stateSchema,
} from "@/lib/schemas/master-management/state";
import { InputWithLabelVariant } from "@/lib/types/common";
import { cn, debugLog } from "@/lib/utils";

interface StateDetailsProps {
  isOpen: boolean;
  onClose: () => void;
}

const StateModal = ({ isOpen, onClose }: StateDetailsProps) => {
  const router = useRouter();
  const [countries, setCountries] = useState<CountriesData>([]);
  const [isLoadingCountries, setIsLoadingCountries] = useState(false);

  const {
    handleSubmit,
    reset,
    control,
    formState: { isSubmitting },
  } = useForm<StateFormValues>({
    resolver: zodResolver(stateSchema),
    defaultValues: stateDefaultValues,
  });

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const loadCountries = async () => {
      setIsLoadingCountries(true);

      try {
        const response = await getCountries({});
        setCountries(response.data ?? []);
      } catch (error) {
        debugLog.error("Failed to load countries:", error);
        setCountries([]);
      } finally {
        setIsLoadingCountries(false);
      }
    };

    void loadCountries();
  }, [isOpen]);

  const onSubmit = async (data: StateFormValues) => {
    try {
      debugLog.info("Form Submitted:", data);
      const response = createState(data);
      debugLog.info(response);
      reset();
      router.refresh();
      onClose();
    } catch (error) {
      debugLog.error("Failed to save state:", error);
    }
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose}>
      <div className="w-full">
        <ModalHeader
          title="Add State"
          subtitle="Create new state here. Click save when you're done."
        />
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <Controller
          name="name"
          control={control}
          render={({ field, fieldState }) => (
            <InputWithLabel
              label="State Name"
              inputProps={{ ...field }}
              required={true}
              variant={InputWithLabelVariant.ROW}
              error={fieldState.error?.message}
            />
          )}
        />
        <Controller
          name="code"
          control={control}
          render={({ field, fieldState }) => (
            <InputWithLabel
              label="State Code"
              inputProps={{ ...field }}
              required={true}
              variant={InputWithLabelVariant.ROW}
              error={fieldState.error?.message}
            />
          )}
        />
        <Controller
          name="countryId"
          control={control}
          render={({ field, fieldState }) => {
            const selectedCountry = countries.find(
              (country) => String(country.countryId) === field.value,
            );

            return (
              <div className="grid grid-cols-6 gap-2 items-center justify-center">
                <Label
                  required={true}
                  className="col-span-2 whitespace-nowrap text-md font-semibold"
                >
                  Country
                </Label>
                <div className="flex flex-col w-full gap-1 col-span-4">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        type="button"
                        variant="outline"
                        disabled={isLoadingCountries}
                        className={cn(
                          "w-full justify-between border-input bg-transparent font-normal",
                          !selectedCountry && "text-muted-foreground",
                        )}
                      >
                        {isLoadingCountries
                          ? "Loading countries..."
                          : (selectedCountry?.name ?? "Select country")}
                        <ChevronDownIcon className="size-4 opacity-50" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                      {countries.length === 0 ? (
                        <p className="px-1.5 py-1 text-sm text-muted-foreground">
                          No countries found
                        </p>
                      ) : (
                        <DropdownMenuRadioGroup
                          value={field.value}
                          onValueChange={field.onChange}
                        >
                          {countries.map((country) => (
                            <DropdownMenuRadioItem
                              key={country.countryId}
                              value={String(country.countryId)}
                              className="cursor-pointer"
                            >
                              {country.name}
                            </DropdownMenuRadioItem>
                          ))}
                        </DropdownMenuRadioGroup>
                      )}
                    </DropdownMenuContent>
                  </DropdownMenu>
                  {fieldState.error?.message ? (
                    <p className="text-xs text-red-500">
                      {fieldState.error.message}
                    </p>
                  ) : null}
                </div>
              </div>
            );
          }}
        />
        <div className="flex justify-end gap-3 mt-4 md:col-span-2">
          <Button
            type="button"
            onClick={handleClose}
            variant="outline"
            disabled={isSubmitting}
            className="w-1/2 text-sm hover:opacity-90 font-medium rounded-lg text-center min-w-20 w-full md:w-auto"
          >
            Save as Draft
          </Button>
          <Button
            type="submit"
            variant="default"
            disabled={isSubmitting}
            className="w-1/2 text-sm hover:opacity-90 font-medium rounded-lg text-center min-w-20 w-full md:w-auto"
          >
            {isSubmitting ? "Saving..." : "Save & Publish"}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export { StateModal };
