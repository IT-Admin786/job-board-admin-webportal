import { VariantProps } from "class-variance-authority";

import { htmlEditorVariants } from "@/components/common";

export type HtmlEditorVariantProps = VariantProps<typeof htmlEditorVariants>;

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
  className?: string;
  ref?: React.Ref<HtmlEditorHandle>;
}
