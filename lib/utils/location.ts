import {
  LocationAddressFields,
  LocationSelectOption,
} from "@/lib/types/location";

function toCoordinate(value: number) {
  return Number.isFinite(value) ? value : null;
}

function getAddressLine1({ address }: LocationSelectOption) {
  const { name, road, city } = address ?? {};

  if (road) {
    return name && name !== road ? `${name} ${road}` : road;
  }

  return name && name !== city ? name : "";
}

export function toLocationAddressFields(
  location: LocationSelectOption,
): LocationAddressFields {
  const { address } = location;

  return {
    addressLine1: getAddressLine1(location),
    city: address?.city ?? address?.suburb ?? address?.county ?? "",
    state: address?.state ?? "",
    stateCode: address?.stateCode?.toUpperCase() ?? "",
    country: address?.country ?? "",
    countryCode: address?.countryCode?.toUpperCase() ?? "",
    zipCode: address?.zipCode ?? "",
    latitude: toCoordinate(location.latitude),
    longitude: toCoordinate(location.longitude),
  };
}
