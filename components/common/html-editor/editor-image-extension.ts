import Image from "@tiptap/extension-image";
import { ReactNodeViewRenderer } from "@tiptap/react";

import { EditorMediaNodeView } from "@/components/common/html-editor/editor-media-node-view";

export const EditorImage = Image.extend({
  addNodeView() {
    return ReactNodeViewRenderer(EditorMediaNodeView);
  },
});
