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

export type PathLabelKey = keyof typeof PATH_LABELS;

export type PathTree = Partial<{
  [x in PathLabelKey]: Route | PathTree;
}>;

export interface CustomAccordionTriggerProps extends AccordionTriggerProps {
  isDropdownIconHidden?: boolean;
}
