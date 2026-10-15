import { VariantProps } from "class-variance-authority";

import { htmlEditorVariants } from "@/components/common";

export type HtmlEditorVariantProps = VariantProps<typeof htmlEditorVariants>;

export type InsertableFieldLabels = Record<string, string>;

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
  allowImageUpload?: boolean;
  allowVideoUpload?: boolean;
  allowYoutubeEmbed?: boolean;
  ref?: React.Ref<HtmlEditorHandle>;
}
