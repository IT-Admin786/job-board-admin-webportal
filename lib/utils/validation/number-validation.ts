import { preventKeys } from "./common";

const commonPreventKeys = ["e"];
const signKeys = ["-", "+"];
const onlyIntegerKeys = [...commonPreventKeys, "."];
const onlyPositiveIntegerKeys = [...onlyIntegerKeys, ...signKeys];

export const onlyPositiveInteger = (
  e: React.KeyboardEvent<HTMLInputElement>,
) => {
  preventKeys(e, onlyPositiveIntegerKeys);
};

export const onlyInteger = (e: React.KeyboardEvent<HTMLInputElement>) => {
  preventKeys(e, onlyIntegerKeys);
};

export const onlyFloat = (e: React.KeyboardEvent<HTMLInputElement>) => {
  preventKeys(e, commonPreventKeys);
};

export const onlyPositiveFloat = (e: React.KeyboardEvent<HTMLInputElement>) => {
  preventKeys(e, [...commonPreventKeys, ...signKeys]);
};
