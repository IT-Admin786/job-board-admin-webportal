"use client";

import { NodeViewProps, NodeViewWrapper, useEditorState } from "@tiptap/react";
import { ImageIcon, Video, X } from "lucide-react";
import Image from "next/image";

import {
  EditorMediaAlign,
  EditorMediaNode,
} from "@/components/common/html-editor/editor-media-extension";
import { YoutubeIcon } from "@/components/icons";
import { ToolbarTooltip } from "@/components/toolbar-tooltip";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TooltipProvider } from "@/components/ui/tooltip";

import { YOUTUBE_IFRAME_ALLOW } from "@/lib/constants";
import { SvgIcon } from "@/lib/types";
import { cn } from "@/lib/utils";

const MEDIA_NODE_DETAILS: Record<
  EditorMediaNode,
  {
    icon: SvgIcon;
    fallbackName: string;
  }
> = {
  [EditorMediaNode.IMAGE]: { icon: ImageIcon, fallbackName: "Image" },
  [EditorMediaNode.VIDEO]: { icon: Video, fallbackName: "Video" },
  [EditorMediaNode.YOUTUBE]: {
    icon: YoutubeIcon,
    fallbackName: "YouTube video",
  },
};

export function EditorMediaNodeView({
  node,
  selected,
  editor,
  getPos,
}: NodeViewProps) {
  const { src, alt, title, align, width } = node.attrs;
  const hasLayout = Boolean(align || width);
  const mediaNode =
    Object.values(EditorMediaNode).find((name) => name === node.type.name) ??
    EditorMediaNode.IMAGE;
  const { icon: ChipIcon, fallbackName } = MEDIA_NODE_DETAILS[mediaNode];
  const mediaName = alt || title || fallbackName;
  const showPreview = useEditorState({
    editor,
    selector: ({ editor }) => editor.storage.editorMedia.showPreview,
  });
  const isPreviewVisible = showPreview && Boolean(src);

  const onSelect = () => {
    const position = getPos();
    if (position !== undefined) {
      editor.chain().focus().setNodeSelection(position).run();
    }
  };

  const onRemove = () => {
    const position = getPos();
    if (position !== undefined) {
      editor.chain().focus().removeMediaAt(position).run();
    }
  };

  const removeButton = editor.isEditable && (
    <TooltipProvider>
      <ToolbarTooltip label="Remove item">
        <Button
          type="button"
          variant={isPreviewVisible ? "default" : "ghost"}
          size="icon-xs"
          aria-label={`Remove ${mediaName}`}
          className={cn(
            "rounded-full",
            isPreviewVisible
              ? "absolute top-2 right-2 z-10 opacity-0 transition-opacity group-hover:opacity-100 hover:bg-primary focus-visible:opacity-100"
              : "size-5",
            isPreviewVisible && selected && "opacity-100",
          )}
          onClick={onRemove}
        >
          <X />
        </Button>
      </ToolbarTooltip>
    </TooltipProvider>
  );

  if (!isPreviewVisible) {
    return (
      <NodeViewWrapper data-drag-handle title={src} className="m-1 w-fit">
        <Badge
          variant="secondary"
          className={cn(
            "h-6 max-w-full pr-0.5",
            selected && "ring-2 ring-ring",
          )}
        >
          <ChipIcon data-icon="inline-start" />
          <span className="truncate">{mediaName}</span>
          {removeButton}
        </Badge>
      </NodeViewWrapper>
    );
  }

  const selectedClassName = selected && "outline-2 outline-ring";
  const mediaSizeClassName = width
    ? "h-auto w-full"
    : "h-auto w-auto max-w-full";

  const previews: Record<EditorMediaNode, React.ReactNode> = {
    [EditorMediaNode.IMAGE]: (
      <Image
        src={src}
        alt={alt ?? ""}
        title={title ?? undefined}
        width={0}
        height={0}
        unoptimized
        draggable={false}
        className={cn(mediaSizeClassName, selectedClassName)}
      />
    ),
    [EditorMediaNode.VIDEO]: (
      <video
        src={src}
        title={title ?? undefined}
        controls
        preload="metadata"
        className={cn(mediaSizeClassName, "rounded-md", selectedClassName)}
      />
    ),
    [EditorMediaNode.YOUTUBE]: (
      <iframe
        src={src}
        title={mediaName}
        allow={YOUTUBE_IFRAME_ALLOW}
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
        className={cn("aspect-video w-full rounded-md", selectedClassName)}
      />
    ),
  };

  const selectOverlay = editor.isEditable && !selected && (
    <div
      role="button"
      tabIndex={-1}
      aria-label={`Select ${mediaName}`}
      className="absolute inset-0 cursor-pointer rounded-md transition-colors hover:bg-primary/10 hover:outline-2 hover:outline-ring/60"
      onMouseDown={(event) => event.preventDefault()}
      onClick={onSelect}
    />
  );

  const selectedHint = editor.isEditable && selected && (
    <Badge className="pointer-events-none absolute bottom-2 left-2 z-10 shadow-sm">
      Align & size from the toolbar above
    </Badge>
  );

  return (
    <NodeViewWrapper
      data-drag-handle
      className={cn(
        "group relative m-2 max-w-full",
        mediaNode === EditorMediaNode.YOUTUBE ? "w-full max-w-xl" : "w-fit",
        hasLayout && "m-0",
        align === EditorMediaAlign.CENTER && "mx-auto",
        width && "w-full max-w-full",
      )}
    >
      {previews[mediaNode]}
      {selectOverlay}
      {selectedHint}
      {removeButton}
    </NodeViewWrapper>
  );
}
