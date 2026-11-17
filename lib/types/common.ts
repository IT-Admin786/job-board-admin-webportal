import { Combobox } from "@base-ui/react";
import { VariantProps } from "class-variance-authority";
import { LucideIcon } from "lucide-react";
import { Route } from "next";
import { AccordionTriggerProps } from "radix-ui/accordion";
import { SwitchProps as RadixSwitchProps } from "radix-ui/switch";
import { DayPickerProps } from "react-day-picker";

import { Button } from "@/components/ui/button";

import { FIELD_VARIANTS, PATH_ICONS, PATH_LABELS } from "@/lib/constants";

export interface LabelProps extends React.ComponentProps<"label"> {
  required?: boolean;
}

export enum StatusEnum {
  ACTIVE = "active",
  INACTIVE = "inactive",
  ALL = "all",
}

export type SwitchProps = RadixSwitchProps;

export interface InputFieldProps extends VariantProps<typeof FIELD_VARIANTS> {
  label: React.ReactNode;
  labelProps?: Omit<LabelProps, "required" | "children">;
  inputProps: Omit<
    React.ComponentProps<"input">,
    "required" | "children" | "value"
  > & { value?: string | null | number | readonly string[] };
  containerClassName?: string;
  required?: boolean;
  error?: string;
}

export type PathLabelKey = keyof typeof PATH_LABELS;

export type PathTree = Partial<{
  [x in PathLabelKey]: Route | PathTree;
}>;

export type PathIcon = Partial<{ [x in PathLabelKey]: LucideIcon }>;

export type SvgIconProps = React.SVGProps<SVGSVGElement>;

export type SvgIcon = React.ComponentType<SvgIconProps>;

export type PathIconKeys = keyof typeof PATH_ICONS;

export interface CustomAccordionTriggerProps extends AccordionTriggerProps {
  isDropdownIconHidden?: boolean;
}

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  trigger?: React.ReactElement;
  isDissmissable?: boolean;
  className?: string;
}
export type ModalPropsWithoutChildren = Omit<ModalProps, "children">;

export interface CommonSchemaOptionsBase {
  name?: string;
  regex?: RegExp;
}
export interface CommonSchemaOptionsOptional extends CommonSchemaOptionsBase {
  required?: false;
}

export interface CommonSchemaOptionsRequired extends CommonSchemaOptionsBase {
  required?: true;
}

export interface CommonSchemaOptions extends CommonSchemaOptionsBase {
  required?: boolean;
}

export enum TextareaWithLabelVariant {
  ROW = "row",
  COL = "col",
}

export interface ActionOption {
  label: string;
  icon?: LucideIcon;
  onClick: () => void;
  variant?: "default" | "destructive";
  disabled?: boolean;
}

export interface CommonPaginationProps {
  total?: number;
  page?: string | null;
  limit?: string | null;
  pageSizeOptions?: number[];
  disabled?: boolean;
}

export type CalendarProps = Extract<DayPickerProps, { mode: "single" }> & {
  buttonVariant?: React.ComponentProps<typeof Button>["variant"];
};

export enum Gender {
  MALE = "MALE",
  FEMALE = "FEMALE",
  PREFER_NOT_TO_SAY = "PREFER_NOT_TO_SAY",
  OTHER = "OTHER",
}

export type SelectOptionValue = string | number;
export type SelectOptionLabel = string;

export interface SelectOption {
  value: SelectOptionValue;
  label: SelectOptionLabel;
}

export interface ComboboxInputProps extends Combobox.Input.Props {
  showTrigger?: boolean;
  showClear?: boolean;
}

type CommonSelectInputProps = Omit<
  ComboboxInputProps,
  "disabled" | "placeholder"
>;
type CommonSelectProps<SOpt> = Combobox.Root.Props<SOpt, false>;

export interface SelectProps<
  SOpt extends SelectOption,
> extends CommonSelectProps<SOpt> {
  emptyText?: string;
  isInvalid?: boolean;
  onAddNew?: () => void;
  addNewLabel?: string;
  comboInputProps?: CommonSelectInputProps;
  comboboxListProps?: Combobox.List.Props;
  isFetching?: boolean;
  isLoading?: boolean;
  loadingText?: string;
  placeholder?: string;
}

export interface SelectWithLabelProps<SOpt extends SelectOption>
  extends
    VariantProps<typeof FIELD_VARIANTS>,
    Omit<SelectProps<SOpt>, "isInvalid"> {
  label: string;
  labelProps?: Omit<LabelProps, "required" | "children">;
  comboboxProps: CommonSelectProps<SOpt>;
  containerClassName?: string;
  required?: boolean;
  error?: string;
}

export interface MultiSelectProps extends VariantProps<typeof FIELD_VARIANTS> {
  label: string;
  labelProps?: Omit<LabelProps, "required" | "children">;
  comboboxProps: Combobox.Root.Props<SelectOption, true>;
  containerClassName?: string;
  required?: boolean;
  onAddNew?: () => void;
  addNewLabel?: string;
  error?: string;
  isLoading?: boolean;
  placeholder?: string;
  emptyText?: string;
  loadingText?: string;
}

// Lists every key of T (except the omitted ones) as required, so an object
// literal of this type is a type error until every field is mapped. Use it for
// field-by-field mappers so a newly added schema field cannot be forgotten.
export type AllFields<T, OmittedKeys extends keyof T = never> = {
  [K in Exclude<keyof T, OmittedKeys>]: T[K];
};
