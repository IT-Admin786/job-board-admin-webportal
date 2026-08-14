export enum InputType {
  TEXT = "text",
  NUMBER = "number",
  BOOLEAN = "boolean",
}

export const INPUT_OPTIONS = [
  { id: InputType.TEXT, value: InputType.TEXT, label: "Text" },
  { id: InputType.NUMBER, value: InputType.NUMBER, label: "Number" },
  { id: InputType.BOOLEAN, value: InputType.BOOLEAN, label: "Boolean" },
];

export const TRUE_FALSE_OPTIONS = [
  { id: "true", value: "true", label: "True" },
  { id: "false", value: "false", label: "False" },
];
