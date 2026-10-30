import Image from "@tiptap/extension-image";
import { ReactNodeViewRenderer } from "@tiptap/react";

import {
  getMediaNodeViewLayoutAttributes,
  mediaIdAttribute,
  mediaLayoutAttributes,
} from "@/components/common/html-editor/editor-media-extension";
import { EditorMediaNodeView } from "@/components/common/html-editor/editor-media-node-view";

export const EditorImage = Image.extend({
  addAttributes() {
    return {
      ...this.parent?.(),
      ...mediaLayoutAttributes,
      ...mediaIdAttribute,
    };
  },

  addNodeView() {
    return ReactNodeViewRenderer(EditorMediaNodeView, {
      attrs: getMediaNodeViewLayoutAttributes,
    });
  },
});
