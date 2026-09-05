import { SelectOption } from "@/lib/types";

export enum InputType {
  TEXT = "string",
  NUMBER = "number",
  BOOLEAN = "boolean",
}

export const INPUT_OPTIONS: SelectOption[] = [
  { value: InputType.TEXT, label: "Text" },
  { value: InputType.NUMBER, label: "Number" },
  { value: InputType.BOOLEAN, label: "Boolean" },
];

export const TRUE_FALSE_OPTIONS: SelectOption[] = [
  { value: "true", label: "True" },
  { value: "false", label: "False" },
];
