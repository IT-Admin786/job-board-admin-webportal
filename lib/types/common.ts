import { Route } from "next";

export enum InputWithLabelVariant {
  ROW = "row",
  COL = "col",
}
export interface LabelProps extends React.ComponentProps<"label"> {
  required?: boolean;
}

export interface Path {
  label: string;
  route: Route;
}

export type PathTree = {
  [key: string]: Path | PathTree;
};
