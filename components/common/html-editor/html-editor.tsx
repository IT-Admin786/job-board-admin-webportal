"use client";

import { Placeholder } from "@tiptap/extensions";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";

import { HtmlEditorToolbar } from "@/components/common/html-editor";
import { Separator } from "@/components/ui/separator";

import { cn } from "@/lib/utils";

const htmlEditorVariants = cva(
  "rounded-lg border border-input bg-transparent transition-colors focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50 aria-disabled:cursor-not-allowed aria-disabled:bg-input/50 aria-disabled:opacity-50 dark:aria-disabled:bg-input/80",
  {
    variants: {
      variant: {
        simple: "",
        full: "",
      },
    },
    defaultVariants: {
      variant: "simple",
    },
  },
);

type HtmlEditorVariantProps = VariantProps<typeof htmlEditorVariants>;

export interface HtmlEditorHandle {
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

function HtmlEditor({
  value,
  onChange,
  onBlur,
  placeholder,
  variant = "simple",
  editable = true,
  disabled = false,
  className,
  ref,
}: HtmlEditorProps) {
  const isEditable = editable && !disabled;

  const editor = useEditor(
    {
      extensions: [
        StarterKit.configure({
          heading: variant === "full" ? { levels: [1, 2, 3] } : false,
          blockquote: variant === "full" ? {} : false,
          link: { openOnClick: false },
        }),
        Placeholder.configure({ placeholder }),
      ],
      content: value ?? "",
      editable: isEditable,
      editorProps: {
        attributes: {
          class: "tiptap",
        },
      },
      immediatelyRender: false,
      onUpdate: ({ editor }) => onChange?.(editor.getHTML()),
      onBlur: () => onBlur?.(),
    },
    [variant],
  );

  React.useEffect(() => {
    if (!editor) {
      return;
    }

    const nextValue = value ?? "";
    if (nextValue !== editor.getHTML()) {
      editor.commands.setContent(nextValue, { emitUpdate: false });
    }
  }, [value, editor]);

  React.useEffect(() => {
    editor?.setEditable(isEditable);
  }, [editor, isEditable]);

  React.useImperativeHandle(
    ref,
    () => ({
      focus: () => {
        editor?.commands.focus();
      },
    }),
    [editor],
  );

  return (
    <div
      data-slot="html-editor"
      aria-disabled={disabled}
      className={cn(htmlEditorVariants({ variant }), className)}
    >
      <HtmlEditorToolbar editor={editor} variant={variant} />
      <Separator />
      <EditorContent editor={editor} className="px-2.5 py-2" />
    </div>
  );
}

export { HtmlEditor, htmlEditorVariants };
