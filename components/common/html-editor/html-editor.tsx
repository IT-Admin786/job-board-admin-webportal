"use client";

import { FontFamily, FontSize, TextStyle } from "@tiptap/extension-text-style";
import { Placeholder } from "@tiptap/extensions";
import { EditorContent, useEditor, useEditorState } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { cva } from "class-variance-authority";
import * as React from "react";

import {
  EditorImage,
  EditorMedia,
  EditorVideo,
  EditorYoutube,
  FieldChip,
  HtmlEditorToolbar,
} from "@/components/common/html-editor";
import { Separator } from "@/components/ui/separator";

import { HtmlEditorProps } from "@/lib/types/common-components";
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

function HtmlEditor({
  value,
  onChange,
  onBlur,
  placeholder,
  variant = "simple",
  editable = true,
  disabled = false,
  className,
  editorClassName,
  insertableFields,
  insertableFieldCreator,
  allowImageUpload = false,
  allowVideoUpload = false,
  allowYoutubeEmbed = false,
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
        TextStyle,
        FontFamily,
        FontSize,
        EditorImage,
        EditorVideo,
        EditorYoutube,
        EditorMedia,
        Placeholder.configure({ placeholder }),
        FieldChip,
      ],
      content: value ?? "",
      editable: isEditable,
      editorProps: {
        attributes: {
          class: cn(editorClassName),
        },
      },
      immediatelyRender: false,
      onUpdate: ({ editor }) => onChange?.(editor.getHTML()),
      onBlur,
    },
    [variant],
  );

  const showMediaPreview = useEditorState({
    editor,
    selector: ({ editor }) => editor?.storage.editorMedia.showPreview ?? true,
  });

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

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key.toLowerCase() === "b" && (event.ctrlKey || event.metaKey)) {
      event.stopPropagation();
    }
  };

  return (
    <div
      data-slot="html-editor"
      aria-disabled={disabled}
      className={cn(htmlEditorVariants({ variant }), className)}
      onKeyDown={handleKeyDown}
    >
      <HtmlEditorToolbar
        editor={editor}
        variant={variant}
        insertableFields={insertableFields}
        insertableFieldCreator={insertableFieldCreator}
        allowImageUpload={allowImageUpload}
        allowVideoUpload={allowVideoUpload}
        allowYoutubeEmbed={allowYoutubeEmbed}
      />
      <Separator />
      <EditorContent
        editor={editor}
        data-media-preview={showMediaPreview}
        className="px-2.5 py-2"
      />
    </div>
  );
}

export { HtmlEditor, htmlEditorVariants };
