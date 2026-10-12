"use client";

import { NodeViewProps, NodeViewWrapper, useEditorState } from "@tiptap/react";
import { ImageIcon, X } from "lucide-react";
import Image from "next/image";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import { cn } from "@/lib/utils";

export function EditorImageNodeView({
  node,
  selected,
  editor,
  getPos,
}: NodeViewProps) {
  const { src, alt, title } = node.attrs;
  const imageName = alt || title || "Image";
  const showPreview = useEditorState({
    editor,
    selector: ({ editor }) => editor.storage.image.showPreview,
  });

  const onRemove = () => {
    const position = getPos();
    if (position !== undefined) {
      editor.chain().focus().removeImageAt(position).run();
    }
  };

  const removeButton = editor.isEditable && (
    <Button
      type="button"
      variant={showPreview ? "destructive" : "ghost"}
      size="icon-xs"
      aria-label={`Remove ${imageName}`}
      className={cn(
        showPreview
          ? "absolute top-2 right-2 opacity-0 transition-opacity group-hover:opacity-100 focus-visible:opacity-100"
          : "size-5 rounded-full",
        showPreview && selected && "opacity-100",
      )}
      onClick={onRemove}
    >
      <X />
    </Button>
  );

  if (!showPreview) {
    return (
      <NodeViewWrapper data-drag-handle title={src} className="m-1 w-fit">
        <Badge
          variant="secondary"
          className={cn(
            "h-6 max-w-full pr-0.5",
            selected && "ring-2 ring-ring",
          )}
        >
          <ImageIcon data-icon="inline-start" />
          <span className="truncate">{imageName}</span>
          {removeButton}
        </Badge>
      </NodeViewWrapper>
    );
  }

  return (
    <NodeViewWrapper className="group relative w-fit max-w-full m-2">
      <Image
        src={src}
        alt={alt ?? ""}
        title={title ?? undefined}
        width={0}
        height={0}
        unoptimized
        draggable={false}
        data-drag-handle
        className={cn(
          "h-auto w-auto max-w-full",
          selected && "outline-2 outline-ring",
        )}
      />
      {removeButton}
    </NodeViewWrapper>
  );
}
