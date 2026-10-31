import { searchLocations } from "@/lib/api/location";
import { ApiLocationAutocomplete } from "@/lib/schemas/location";
import { LocationSelectOption } from "@/lib/types/location";
import { useApiSelect } from "./use-api-select";

export function useLocationSearch() {
  const { selectOptions, isFetching, setSearch, debouncedSearch } =
    useApiSelect<ApiLocationAutocomplete, LocationSelectOption>({
      queryKey: ["location-search"],
      fetchFunction: searchLocations,
      objectToSelectOption: (location) => ({
        value: location.placeId ?? location.displayName ?? "",
        label: location.displayName ?? "",
        latitude: Number(location.latitude),
        longitude: Number(location.longitude),
        address: location.address,
      }),
    });

  return {
    items: debouncedSearch ? selectOptions : [],
    isSearching: isFetching,
    onInputValueChange: setSearch,
  };
}
