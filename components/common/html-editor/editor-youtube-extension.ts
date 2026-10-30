import { mergeAttributes, Node } from "@tiptap/core";
import { ReactNodeViewRenderer } from "@tiptap/react";

import {
  EditorMediaNode,
  getMediaNodeViewLayoutAttributes,
  mediaLayoutAttributes,
} from "@/components/common/html-editor/editor-media-extension";
import { EditorMediaNodeView } from "@/components/common/html-editor/editor-media-node-view";

import { YOUTUBE_EMBED_BASE_URL, YOUTUBE_IFRAME_ALLOW } from "@/lib/constants";

export const EditorYoutube = Node.create({
  name: EditorMediaNode.YOUTUBE,
  group: "block",
  atom: true,
  draggable: true,
  selectable: true,

  addAttributes() {
    return {
      src: { default: null },
      title: { default: "YouTube video" },
      ...mediaLayoutAttributes,
    };
  },

  parseHTML() {
    return [{ tag: `iframe[src^="${YOUTUBE_EMBED_BASE_URL}"]` }];
  },

  renderHTML({ HTMLAttributes }) {
    return [
      "iframe",
      mergeAttributes(HTMLAttributes, {
        width: "640",
        height: "360",
        frameborder: "0",
        allow: YOUTUBE_IFRAME_ALLOW,
        referrerpolicy: "strict-origin-when-cross-origin",
        allowfullscreen: "true",
      }),
    ];
  },

  addNodeView() {
    return ReactNodeViewRenderer(EditorMediaNodeView, {
      attrs: getMediaNodeViewLayoutAttributes,
    });
  },
});
