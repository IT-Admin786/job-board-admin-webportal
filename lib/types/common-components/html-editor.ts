import { VariantProps } from "class-variance-authority";

import { htmlEditorVariants } from "@/components/common";

export type HtmlEditorVariantProps = VariantProps<typeof htmlEditorVariants>;

export type InsertableFieldLabels = Record<string, string>;

export type InsertFieldHandler = (
  fieldPath: string,
  fieldLabel: string,
) => void;

export interface InsertableFieldCreator {
  label: string;
  onAddNew: (insertField: InsertFieldHandler) => void;
}

interface HtmlEditorHandle {
  focus: () => void;
}

export interface HtmlEditorProps extends HtmlEditorVariantProps {
  value?: string | null;
  onChange?: (html: string) => void;
  onBlur?: () => void;
  placeholder?: string;
  editable?: boolean;
  disabled?: boolean;
  editorClassName?: string;
  className?: string;
  insertableFields?: InsertableFieldLabels;
  insertableFieldCreator?: InsertableFieldCreator;
  allowImageUpload?: boolean;
  allowVideoUpload?: boolean;
  allowYoutubeEmbed?: boolean;
  ref?: React.Ref<HtmlEditorHandle>;
}
