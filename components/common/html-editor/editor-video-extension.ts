import { mergeAttributes, Node } from "@tiptap/core";
import { ReactNodeViewRenderer } from "@tiptap/react";

import {
  EditorMediaNode,
  getMediaNodeViewLayoutAttributes,
  mediaIdAttribute,
  mediaLayoutAttributes,
} from "@/components/common/html-editor/editor-media-extension";
import { EditorMediaNodeView } from "@/components/common/html-editor/editor-media-node-view";

export const EditorVideo = Node.create({
  name: EditorMediaNode.VIDEO,
  group: "block",
  atom: true,
  draggable: true,
  selectable: true,

  addAttributes() {
    return {
      src: { default: null },
      title: { default: null },
      ...mediaLayoutAttributes,
      ...mediaIdAttribute,
    };
  },

  parseHTML() {
    return [{ tag: "video[src]" }];
  },

  renderHTML({ HTMLAttributes }) {
    return [
      "video",
      mergeAttributes(HTMLAttributes, { controls: "", preload: "metadata" }),
    ];
  },

  addNodeView() {
    return ReactNodeViewRenderer(EditorMediaNodeView, {
      attrs: getMediaNodeViewLayoutAttributes,
    });
  },
});
