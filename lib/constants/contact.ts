import { Gender, GenderOptions } from "@/lib/types";

export const GENDER_OPTIONS: GenderOptions[] = [
  { value: Gender.MALE, label: "Male" },
  { value: Gender.FEMALE, label: "Female" },
  { value: Gender.PREFER_NOT_TO_SAY, label: "Prefer not to say" },
] as const;
