export enum InputWithLabelVariant {
  ROW = "row",
  COL = "col",
}
export interface LabelProps extends React.ComponentProps<"label"> {
  required?: boolean;
}
