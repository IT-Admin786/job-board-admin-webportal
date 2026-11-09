import { Editor, Extension } from "@tiptap/core";
import { Node as ProseMirrorNode } from "@tiptap/pm/model";
import { NodeSelection, Selection } from "@tiptap/pm/state";

import { MEDIA_ID_ATTRIBUTE } from "@/lib/constants";

export enum EditorMediaNode {
  IMAGE = "image",
  VIDEO = "video",
  YOUTUBE = "youtube",
}

export enum EditorMediaAlign {
  LEFT = "left",
  CENTER = "center",
  RIGHT = "right",
}

export enum EditorMediaWidth {
  SMALL = "25%",
  MEDIUM = "50%",
  FULL = "100%",
}

export enum EditorMediaSpacing {
  DEFAULT = 16,
  MEDIUM = 24,
  LARGE = 32,
}

export const EDITOR_MEDIA_SPACING_MAX = 96;

export interface EditorMediaLayout {
  align?: EditorMediaAlign | null;
  width?: EditorMediaWidth | null;
  spacing?: number | null;
}

export interface EditorMediaAttributes extends EditorMediaLayout {
  src: string;
  alt?: string;
  title?: string;
  mediaId?: string;
}

// Id of the Media library item an image or video was inserted from. Saved in
// the HTML so the blog can report which library media its content uses.
export const mediaIdAttribute = {
  mediaId: {
    default: null,
    parseHTML: (element: HTMLElement) =>
      element.getAttribute(MEDIA_ID_ATTRIBUTE),
    renderHTML: ({ mediaId }: Pick<EditorMediaAttributes, "mediaId">) =>
      mediaId ? { [MEDIA_ID_ATTRIBUTE]: mediaId } : {},
  },
};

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
      setMediaLayout: (layout: EditorMediaLayout) => ReturnType;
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

const FLOATING_MEDIA_ALIGNS = new Set<EditorMediaAlign | null | undefined>([
  EditorMediaAlign.LEFT,
  EditorMediaAlign.RIGHT,
]);

function parseMediaSpacing(value: string | null): number | null {
  const spacing = Number(value);
  return value && Number.isInteger(spacing) && spacing >= 0 ? spacing : null;
}

function getMediaSpacingAttributes(
  spacing?: number | null,
): Record<string, string> {
  return spacing === null || spacing === undefined
    ? {}
    : { "data-spacing": String(spacing), style: `--media-gap: ${spacing}px` };
}

function parseEnumValue<T extends string>(
  values: Record<string, T>,
  value: string | null,
): T | null {
  return Object.values(values).find((item) => item === value) ?? null;
}

export const mediaLayoutAttributes = {
  align: {
    default: null,
    parseHTML: (element: HTMLElement) =>
      parseEnumValue(EditorMediaAlign, element.getAttribute("data-align")),
    renderHTML: ({ align }: EditorMediaLayout) =>
      align ? { "data-align": align } : {},
  },
  width: {
    default: null,
    parseHTML: (element: HTMLElement) =>
      parseEnumValue(EditorMediaWidth, element.getAttribute("data-width")),
    renderHTML: ({ width }: EditorMediaLayout) =>
      width ? { "data-width": width } : {},
  },
  spacing: {
    default: null,
    parseHTML: (element: HTMLElement) =>
      parseMediaSpacing(element.getAttribute("data-spacing")),
    renderHTML: ({ spacing }: EditorMediaLayout) =>
      getMediaSpacingAttributes(spacing),
  },
};

export function getMediaNodeViewLayoutAttributes({
  node,
}: {
  node: ProseMirrorNode;
}): Record<string, string> {
  return {
    "data-align": node.attrs.align ?? "",
    "data-width": node.attrs.width ?? "",
    "data-spacing": "",
    style: "",
    ...getMediaSpacingAttributes(node.attrs.spacing),
  };
}

export function isMediaWidthAllowed(
  nodeName: string,
  width: EditorMediaWidth,
): boolean {
  return width !== EditorMediaWidth.SMALL || nodeName === EditorMediaNode.IMAGE;
}

export function getSelectedMediaNode(selection: Selection) {
  if (
    selection instanceof NodeSelection &&
    MEDIA_NODE_NAMES.has(selection.node.type.name)
  ) {
    return selection.node;
  }
  return null;
}

export function hasEditorMedia(editor: Editor): boolean {
  let hasMedia = false;

  editor.state.doc.descendants((node) => {
    if (hasMedia) return false;
    hasMedia = MEDIA_NODE_NAMES.has(node.type.name);
    return !hasMedia;
  });

  return hasMedia;
}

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
      setMediaLayout:
        (layout) =>
        ({ state, commands }) => {
          const mediaNode = getSelectedMediaNode(state.selection);
          if (!mediaNode) {
            return false;
          }

          const nextLayout: EditorMediaLayout = {
            align: mediaNode.attrs.align,
            width: mediaNode.attrs.width,
            spacing: mediaNode.attrs.spacing,
            ...layout,
          };

          if (
            nextLayout.width &&
            !isMediaWidthAllowed(mediaNode.type.name, nextLayout.width)
          ) {
            return false;
          }

          const isFloating = FLOATING_MEDIA_ALIGNS.has(nextLayout.align);
          const isFullWidth =
            !nextLayout.width || nextLayout.width === EditorMediaWidth.FULL;

          if (isFloating && isFullWidth && "align" in layout) {
            nextLayout.width = EditorMediaWidth.MEDIUM;
          } else if (isFloating && nextLayout.width === EditorMediaWidth.FULL) {
            nextLayout.align = null;
          }

          return commands.updateAttributes(mediaNode.type.name, nextLayout);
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
