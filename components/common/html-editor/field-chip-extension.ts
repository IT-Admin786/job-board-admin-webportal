import { mergeAttributes, Node } from "@tiptap/core";

declare module "@tiptap/core" {
  interface Commands<ReturnType> {
    fieldChip: {
      insertFieldChip: (attrs: {
        fieldPath: string;
        fieldLabel: string;
      }) => ReturnType;
    };
  }
}

export const FieldChip = Node.create({
  name: "fieldChip",
  group: "inline",
  inline: true,
  atom: true,
  selectable: true,

  addAttributes() {
    return {
      fieldPath: {
        default: null,
        parseHTML: (element) => element.getAttribute("data-field-path"),
        renderHTML: (attributes) => ({
          "data-field-path": attributes.fieldPath,
        }),
      },
      fieldLabel: {
        default: null,
        parseHTML: (element) => element.getAttribute("data-field-label"),
        renderHTML: (attributes) => ({
          "data-field-label": attributes.fieldLabel,
        }),
      },
    };
  },

  parseHTML() {
    return [{ tag: "span[data-field-path]" }];
  },

  renderHTML({ HTMLAttributes, node }) {
    return [
      "span",
      mergeAttributes(HTMLAttributes, {
        contenteditable: "false",
        class:
          "inline-flex items-center rounded-md bg-primary/10 px-1.5 py-0.5 text-xs font-medium text-primary",
      }),
      node.attrs.fieldLabel,
    ];
  },

  addCommands() {
    return {
      insertFieldChip:
        (attrs) =>
        ({ commands }) =>
          commands.insertContent({ type: this.name, attrs }),
    };
  },
});
