import { Editor, Extension } from "@tiptap/core";
import { NodeSelection } from "@tiptap/pm/state";

export enum EditorMediaNode {
  IMAGE = "image",
  VIDEO = "video",
  YOUTUBE = "youtube",
}

export interface EditorMediaAttributes {
  src: string;
  alt?: string;
  title?: string;
}

interface EditorMediaStorage {
  showPreview: boolean;
}

declare module "@tiptap/core" {
  interface Commands<ReturnType> {
    editorMedia: {
      insertMedia: (
        nodeName: EditorMediaNode,
        items: EditorMediaAttributes[],
      ) => ReturnType;
      removeMediaAt: (position: number) => ReturnType;
      removeMediaBySrc: (
        nodeName: EditorMediaNode,
        sources: string[],
      ) => ReturnType;
      setMediaPreview: (showPreview: boolean) => ReturnType;
      toggleMediaPreview: () => ReturnType;
    };
  }

  interface Storage {
    editorMedia: EditorMediaStorage;
  }
}

const MEDIA_PREVIEW_META_KEY = "mediaPreview";
const MEDIA_NODE_NAMES = new Set<string>(Object.values(EditorMediaNode));

export function getEditorMediaSources(
  editor: Editor,
  nodeName: EditorMediaNode,
): string[] {
  const sources = new Set<string>();

  editor.state.doc.descendants((node) => {
    if (node.type.name === nodeName && node.attrs.src) {
      sources.add(node.attrs.src);
    }
  });

  return [...sources];
}

export const EditorMedia = Extension.create<object, EditorMediaStorage>({
  name: "editorMedia",

  addStorage() {
    return { showPreview: true };
  },

  addCommands() {
    return {
      insertMedia:
        (nodeName, items) =>
        ({ state, commands }) => {
          if (items.length === 0) {
            return true;
          }

          const content = items.map((attrs) => ({ type: nodeName, attrs }));
          const { selection } = state;

          return selection instanceof NodeSelection
            ? commands.insertContentAt(selection.to, content)
            : commands.insertContent(content);
        },
      removeMediaAt:
        (position) =>
        ({ state, tr, dispatch }) => {
          const node = state.doc.nodeAt(position);
          if (!node || !MEDIA_NODE_NAMES.has(node.type.name)) {
            return false;
          }
          if (dispatch) {
            tr.delete(position, position + node.nodeSize);
          }
          return true;
        },
      removeMediaBySrc:
        (nodeName, sources) =>
        ({ state, tr, dispatch }) => {
          const sourcesToRemove = new Set(sources);
          const mediaRanges: { from: number; to: number }[] = [];

          state.doc.descendants((node, position) => {
            if (
              node.type.name === nodeName &&
              sourcesToRemove.has(node.attrs.src)
            ) {
              mediaRanges.push({
                from: position,
                to: position + node.nodeSize,
              });
            }
          });

          if (dispatch) {
            mediaRanges
              .reverse()
              .forEach(({ from, to }) =>
                tr.delete(tr.mapping.map(from), tr.mapping.map(to)),
              );
          }
          return true;
        },
      setMediaPreview:
        (showPreview) =>
        ({ tr, dispatch }) => {
          if (dispatch) {
            this.storage.showPreview = showPreview;
            tr.setMeta(MEDIA_PREVIEW_META_KEY, showPreview);
          }
          return true;
        },
      toggleMediaPreview:
        () =>
        ({ commands }) =>
          commands.setMediaPreview(!this.storage.showPreview),
    };
  },
});
