import Image from "@tiptap/extension-image";
import { ReactNodeViewRenderer } from "@tiptap/react";

import {
  getMediaNodeViewLayoutAttributes,
  mediaLayoutAttributes,
} from "@/components/common/html-editor/editor-media-extension";
import { EditorMediaNodeView } from "@/components/common/html-editor/editor-media-node-view";

export const EditorImage = Image.extend({
  addAttributes() {
    return {
      ...this.parent?.(),
      ...mediaLayoutAttributes,
    };
  },

  addNodeView() {
    return ReactNodeViewRenderer(EditorMediaNodeView, {
      attrs: getMediaNodeViewLayoutAttributes,
    });
  },
});
