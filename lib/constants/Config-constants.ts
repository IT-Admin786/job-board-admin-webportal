export enum InputType {
  TEXT = "text",
  NUMBER = "number",
  BOOLEAN = "boolean",
}

export const INPUT_TYPE_LABELS: Record<InputType, string> = {
  [InputType.TEXT]: "Text",
  [InputType.NUMBER]: "Number",
  [InputType.BOOLEAN]: "Boolean",
};

export const INPUT_OPTIONS = Object.values(InputType).map((value) => ({
  id: value,
  value,
  label: INPUT_TYPE_LABELS[value],
}));

export const TRUE_FALSE_OPTIONS = [
  { id: "true", value: "true", label: "True" },
  { id: "false", value: "false", label: "False" },
];
