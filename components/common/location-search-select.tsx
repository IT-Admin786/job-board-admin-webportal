"use client";

import { MapPin } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { InputGroupAddon } from "@/components/ui/input-group";

import {
  LOCATION_SEARCH_MIN_QUERY_LENGTH,
  LOCATIONIQ_ATTRIBUTION_URL,
} from "@/lib/constants";
import { LocationSelectOption } from "@/lib/types/location";
import { useLocationSearch } from "@/hooks/use-location-search";

interface LocationSearchSelectProps {
  label?: string;
  description?: string;
  placeholder?: string;
  disabled?: boolean;
  containerClassName?: string;
  onSelect: (location: LocationSelectOption) => void;
}

export function LocationSearchSelect({
  label = "Search Address",
  description,
  placeholder = "Start typing an address, city or ZIP code",
  disabled,
  containerClassName,
  onSelect,
}: LocationSearchSelectProps) {
  const [selectedLocation, setSelectedLocation] =
    useState<LocationSelectOption | null>(null);
  const { items, isSearching, onInputValueChange } = useLocationSearch();

  return (
    <Field className={containerClassName}>
      <FieldLabel>{label}</FieldLabel>
      <Combobox
        items={items}
        filter={null}
        value={selectedLocation}
        onInputValueChange={onInputValueChange}
        onValueChange={(location: LocationSelectOption | null) => {
          setSelectedLocation(location);
          if (location) onSelect(location);
        }}
        isItemEqualToValue={(item, value) => item?.value === value?.value}
      >
        <ComboboxInput
          className="w-full"
          placeholder={placeholder}
          disabled={disabled}
          showTrigger={false}
          showClear
        >
          <InputGroupAddon
            align="inline-start"
            className="text-muted-foreground"
          >
            <MapPin />
          </InputGroupAddon>
        </ComboboxInput>

        <ComboboxContent className="min-w-(--anchor-width)">
          <ComboboxEmpty>
            {isSearching
              ? "Searching…"
              : `Type at least ${LOCATION_SEARCH_MIN_QUERY_LENGTH} characters to search`}
          </ComboboxEmpty>
          <ComboboxList className="max-h-72">
            {(location: LocationSelectOption) => (
              <ComboboxItem key={location.value} value={location}>
                {location.label}
              </ComboboxItem>
            )}
          </ComboboxList>
          <p className="px-2 pb-1 text-right text-xs text-muted-foreground">
            Search by{" "}
            <Link
              href={LOCATIONIQ_ATTRIBUTION_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              LocationIQ.com
            </Link>
          </p>
        </ComboboxContent>
      </Combobox>
      {description && <FieldDescription>{description}</FieldDescription>}
    </Field>
  );
}
