import { Route } from "next";
import { AccordionTriggerProps } from "radix-ui/accordion";

import { PATH_LABELS } from "@/lib/constants";

export enum InputWithLabelVariant {
  ROW = "row",
  COL = "col",
}
export interface LabelProps extends React.ComponentProps<"label"> {
  required?: boolean;
}

export interface InputFieldProps {
  label: React.ReactNode;
  labelProps?: Omit<LabelProps, "required" | "children">;
  inputProps: Omit<React.ComponentProps<"input">, "required" | "children">;
  variant?: InputWithLabelVariant;
  containerClassName?: string;
  required?: boolean;
  error?: string;
}

export type PathLabelKey = keyof typeof PATH_LABELS;

export type PathTree = Partial<{
  [x in PathLabelKey]: Route | PathTree;
}>;

export interface CustomAccordionTriggerProps extends AccordionTriggerProps {
  isDropdownIconHidden?: boolean;
}
