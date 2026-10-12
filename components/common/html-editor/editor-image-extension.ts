import Image from "@tiptap/extension-image";
import { ReactNodeViewRenderer } from "@tiptap/react";

import { EditorImageNodeView } from "@/components/common/html-editor/editor-image-node-view";

interface EditorImageAttributes {
  src: string;
  alt?: string;
  title?: string;
}

interface EditorImageStorage {
  showPreview: boolean;
}

declare module "@tiptap/core" {
  interface Commands<ReturnType> {
    editorImage: {
      insertImages: (images: EditorImageAttributes[]) => ReturnType;
      removeImageAt: (position: number) => ReturnType;
      setImagePreview: (showPreview: boolean) => ReturnType;
      toggleImagePreview: () => ReturnType;
    };
  }

  interface Storage {
    image: EditorImageStorage;
  }
}

const IMAGE_PREVIEW_META_KEY = "imagePreview";

export const EditorImage = Image.extend<
  NonNullable<Parameters<typeof Image.configure>[0]>,
  EditorImageStorage
>({
  addStorage() {
    return { showPreview: true };
  },

  addCommands() {
    return {
      ...this.parent?.(),
      insertImages:
        (images) =>
        ({ commands }) =>
          images.length > 0 &&
          commands.insertContent(
            images.map((attrs) => ({ type: this.name, attrs })),
          ),
      removeImageAt:
        (position) =>
        ({ state, tr, dispatch }) => {
          const node = state.doc.nodeAt(position);
          if (node?.type.name !== this.name) {
            return false;
          }
          if (dispatch) {
            tr.delete(position, position + node.nodeSize);
          }
          return true;
        },
      setImagePreview:
        (showPreview) =>
        ({ tr, dispatch }) => {
          if (dispatch) {
            this.storage.showPreview = showPreview;
            tr.setMeta(IMAGE_PREVIEW_META_KEY, showPreview);
          }
          return true;
        },
      toggleImagePreview:
        () =>
        ({ commands }) =>
          commands.setImagePreview(!this.storage.showPreview),
    };
  },

  addNodeView() {
    return ReactNodeViewRenderer(EditorImageNodeView);
  },
});
