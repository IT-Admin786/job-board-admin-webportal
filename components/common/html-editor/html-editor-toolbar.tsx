"use client";

import { useEditorState, type Editor } from "@tiptap/react";
import { VariantProps } from "class-variance-authority";
import {
  ALargeSmall,
  Bold,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Heading1,
  Heading2,
  Heading3,
  ImagePlus,
  Italic,
  Link2,
  List,
  ListOrdered,
  Pilcrow,
  Quote,
  Redo2,
  Scaling,
  SquareSquare,
  Strikethrough,
  TextAlignCenter,
  TextAlignEnd,
  TextAlignStart,
  Type,
  Underline,
  Undo2,
  Variable,
  Video,
} from "lucide-react";
import * as React from "react";

import { ActionMenu } from "@/components/common/action-menu";
import {
  EDITOR_MEDIA_SPACING_MAX,
  EditorMediaAlign,
  EditorMediaLayout,
  EditorMediaNode,
  EditorMediaSpacing,
  EditorMediaWidth,
  getEditorMediaSources,
  getSelectedMediaNode,
  hasEditorMedia,
  htmlEditorVariants,
  isMediaWidthAllowed,
} from "@/components/common/html-editor";
import { InsertFieldMenu } from "@/components/common/html-editor/insert-field-menu";
import {
  MediaPickerModal,
  MediaPickerSelection,
  MediaPickerType,
} from "@/components/common/media-picker-modal";
import { YoutubeIcon } from "@/components/icons";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Separator } from "@/components/ui/separator";
import { Toggle } from "@/components/ui/toggle";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

import {
  EDITOR_DEFAULT_FONT_OPTION,
  EDITOR_FONT_FAMILY_OPTIONS,
  EDITOR_FONT_SIZE_OPTIONS,
} from "@/lib/constants";
import { SvgIcon } from "@/lib/types";
import {
  InsertableFieldCreator,
  InsertableFieldLabels,
} from "@/lib/types/common-components";
import { MediaType } from "@/lib/types/master-management";
import { getYoutubeEmbedUrl } from "@/lib/utils";

interface HtmlEditorToolbarProps extends VariantProps<
  typeof htmlEditorVariants
> {
  editor: Editor | null;
  insertableFields?: InsertableFieldLabels;
  insertableFieldCreator?: InsertableFieldCreator;
  allowImageUpload?: boolean;
  allowVideoUpload?: boolean;
  allowYoutubeEmbed?: boolean;
}

interface ToolbarTooltipProps {
  label: string;
  children: React.ReactNode;
}

function ToolbarTooltip({ label, children }: ToolbarTooltipProps) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>{children}</TooltipTrigger>
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  );
}

const TOOLBAR_SCROLL_RATIO = 0.6;

interface ToolbarScrollAreaProps {
  children: React.ReactNode;
}

function ToolbarScrollArea({ children }: ToolbarScrollAreaProps) {
  const scrollRef = React.useRef<HTMLDivElement>(null);
  const contentRef = React.useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = React.useState(false);
  const [canScrollRight, setCanScrollRight] = React.useState(false);

  const updateScrollState = React.useCallback(() => {
    const scrollElement = scrollRef.current;
    if (!scrollElement) {
      return;
    }

    const { scrollLeft, clientWidth, scrollWidth } = scrollElement;
    setCanScrollLeft(scrollLeft > 0);
    setCanScrollRight(Math.ceil(scrollLeft + clientWidth) < scrollWidth);
  }, []);

  React.useEffect(() => {
    const resizeObserver = new ResizeObserver(updateScrollState);
    [scrollRef.current, contentRef.current].forEach(
      (element) => element && resizeObserver.observe(element),
    );
    return () => resizeObserver.disconnect();
  }, [updateScrollState]);

  const scrollToolbar = (direction: 1 | -1) => {
    const scrollElement = scrollRef.current;
    scrollElement?.scrollBy({
      left: direction * scrollElement.clientWidth * TOOLBAR_SCROLL_RATIO,
      behavior: "smooth",
    });
  };

  return (
    <div className="flex items-center">
      {canScrollLeft && (
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          aria-label="Scroll toolbar left"
          className="ml-1.5 shrink-0"
          onClick={() => scrollToolbar(-1)}
        >
          <ChevronLeft />
        </Button>
      )}
      <div
        ref={scrollRef}
        className="html-editor-toolbar min-w-0 flex-1 overflow-x-auto"
        onScroll={updateScrollState}
      >
        <div ref={contentRef} className="flex w-max items-center gap-1 p-1.5">
          {children}
        </div>
      </div>
      {canScrollRight && (
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          aria-label="Scroll toolbar right"
          className="mr-1.5 shrink-0"
          onClick={() => scrollToolbar(1)}
        >
          <ChevronRight />
        </Button>
      )}
    </div>
  );
}

const MEDIA_LAYOUT_NONE = "none";
const MEDIA_LAYOUT_EMPTY_MESSAGE =
  "Select a photo or video in the editor first, then choose an option here.";

interface ToolbarMenuOption {
  value: string;
  label: string;
  icon?: SvgIcon;
  disabled?: boolean;
  style?: React.CSSProperties;
}

interface ToolbarMenuProps {
  label: string;
  icon: SvgIcon;
  value: string;
  options: ToolbarMenuOption[];
  emptyMessage?: string;
  onValueChange: (value: string) => void;
}

function ToolbarMenu({
  label,
  icon: Icon,
  value,
  options,
  emptyMessage,
  onValueChange,
}: ToolbarMenuProps) {
  return (
    <DropdownMenu modal={false}>
      <ToolbarTooltip label={label}>
        <DropdownMenuTrigger asChild>
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label={label}
          >
            <Icon />
          </Button>
        </DropdownMenuTrigger>
      </ToolbarTooltip>
      <DropdownMenuContent
        align="start"
        onCloseAutoFocus={(event) => event.preventDefault()}
      >
        {emptyMessage ? (
          <DropdownMenuLabel className="max-w-56 font-normal text-muted-foreground">
            {emptyMessage}
          </DropdownMenuLabel>
        ) : (
          <DropdownMenuRadioGroup value={value} onValueChange={onValueChange}>
            {options.map(
              ({ value, label, icon: OptionIcon, disabled, style }) => (
                <DropdownMenuRadioItem
                  key={value}
                  value={value}
                  disabled={disabled}
                  style={style}
                >
                  {OptionIcon && <OptionIcon />}
                  {label}
                </DropdownMenuRadioItem>
              ),
            )}
          </DropdownMenuRadioGroup>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

const MEDIA_ALIGN_ICONS: Record<EditorMediaAlign, SvgIcon> = {
  [EditorMediaAlign.LEFT]: TextAlignStart,
  [EditorMediaAlign.CENTER]: TextAlignCenter,
  [EditorMediaAlign.RIGHT]: TextAlignEnd,
};

const MEDIA_ALIGN_OPTIONS: ToolbarMenuOption[] = [
  { value: MEDIA_LAYOUT_NONE, label: "None" },
  {
    value: EditorMediaAlign.LEFT,
    label: "Left",
    icon: TextAlignStart,
  },
  { value: EditorMediaAlign.CENTER, label: "Center", icon: TextAlignCenter },
  {
    value: EditorMediaAlign.RIGHT,
    label: "Right",
    icon: TextAlignEnd,
  },
];

const FONT_FAMILY_OPTIONS: ToolbarMenuOption[] = [
  { value: EDITOR_DEFAULT_FONT_OPTION, label: "Default" },
  ...EDITOR_FONT_FAMILY_OPTIONS.map(({ label, value }) => ({
    value,
    label,
    style: { fontFamily: value },
  })),
];

const FONT_SIZE_OPTIONS: ToolbarMenuOption[] = [
  { value: EDITOR_DEFAULT_FONT_OPTION, label: "Default" },
  ...EDITOR_FONT_SIZE_OPTIONS.map((size) => ({ value: size, label: size })),
];

const MEDIA_SPACING_DEFAULT = "default";
const MEDIA_SPACING_CUSTOM = "custom";

const MEDIA_SPACING_OPTIONS = [
  {
    value: MEDIA_SPACING_DEFAULT,
    label: "Default",
    spacing: EditorMediaSpacing.DEFAULT,
  },
  {
    value: String(EditorMediaSpacing.MEDIUM),
    label: "Medium",
    spacing: EditorMediaSpacing.MEDIUM,
  },
  {
    value: String(EditorMediaSpacing.LARGE),
    label: "Large",
    spacing: EditorMediaSpacing.LARGE,
  },
];

function getMediaSpacingOption(spacing: number | null): string {
  if (spacing === null) {
    return MEDIA_SPACING_DEFAULT;
  }
  return (
    MEDIA_SPACING_OPTIONS.find((option) => option.spacing === spacing)?.value ??
    MEDIA_SPACING_CUSTOM
  );
}

function isValidMediaSpacing(spacing: number): boolean {
  return (
    Number.isInteger(spacing) &&
    spacing >= 0 &&
    spacing <= EDITOR_MEDIA_SPACING_MAX
  );
}

interface MediaSpacingMenuProps {
  spacing: number | null;
  emptyMessage?: string;
  onSpacingChange: (spacing: number | null) => void;
}

function MediaSpacingMenu({
  spacing,
  emptyMessage,
  onSpacingChange,
}: MediaSpacingMenuProps) {
  const [isOpen, setIsOpen] = React.useState(false);
  const [customSpacing, setCustomSpacing] = React.useState<number | null>(null);
  const spacingOption = getMediaSpacingOption(spacing);
  const isCustom = customSpacing !== null;
  const isCustomSpacingValid =
    customSpacing !== null && isValidMediaSpacing(customSpacing);

  const onOpenChange = (open: boolean) => {
    setIsOpen(open);
    if (open) {
      setCustomSpacing(spacingOption === MEDIA_SPACING_CUSTOM ? spacing : null);
    }
  };

  const onOptionChange = (value: string) => {
    if (!value) {
      return;
    }

    if (value === MEDIA_SPACING_CUSTOM) {
      setCustomSpacing(spacing ?? EditorMediaSpacing.DEFAULT);
      return;
    }

    setCustomSpacing(null);
    onSpacingChange(value === MEDIA_SPACING_DEFAULT ? null : Number(value));
  };

  const onApplyCustomSpacing = () => {
    if (!isCustomSpacingValid) {
      return;
    }
    onSpacingChange(customSpacing);
    setIsOpen(false);
  };

  return (
    <Popover open={isOpen} onOpenChange={onOpenChange}>
      <ToolbarTooltip label="Media Spacing">
        <PopoverTrigger asChild>
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label="Media Spacing"
          >
            <SquareSquare />
          </Button>
        </PopoverTrigger>
      </ToolbarTooltip>
      <PopoverContent
        align="start"
        className="w-auto"
        onCloseAutoFocus={(event) => event.preventDefault()}
      >
        {emptyMessage ? (
          <p className="max-w-56 text-sm text-muted-foreground">
            {emptyMessage}
          </p>
        ) : (
          <div className="flex flex-col gap-2">
            <p className="text-sm font-medium">Space between media and text</p>
            <ToggleGroup
              type="single"
              size="sm"
              variant="outline"
              value={isCustom ? MEDIA_SPACING_CUSTOM : spacingOption}
              onValueChange={onOptionChange}
            >
              {MEDIA_SPACING_OPTIONS.map(({ value, label, spacing }) => (
                <ToolbarTooltip key={value} label={`${spacing}px`}>
                  <ToggleGroupItem value={value} aria-label={label}>
                    {label}
                  </ToggleGroupItem>
                </ToolbarTooltip>
              ))}
              <ToggleGroupItem value={MEDIA_SPACING_CUSTOM} aria-label="Custom">
                Custom
              </ToggleGroupItem>
            </ToggleGroup>
            {isCustom && (
              <div className="flex items-center gap-2">
                <Input
                  type="number"
                  min={0}
                  max={EDITOR_MEDIA_SPACING_MAX}
                  step={1}
                  value={
                    customSpacing === null || Number.isNaN(customSpacing)
                      ? ""
                      : String(customSpacing)
                  }
                  aria-label="Custom spacing in pixels"
                  aria-invalid={!isCustomSpacingValid}
                  onChange={(event) =>
                    setCustomSpacing(event.target.valueAsNumber)
                  }
                  onKeyDown={(event) => {
                    if (event.key === "Enter") {
                      event.preventDefault();
                      onApplyCustomSpacing();
                    }
                  }}
                />
                <span className="text-sm text-muted-foreground">px</span>
                <Button
                  type="button"
                  size="sm"
                  disabled={!isCustomSpacingValid}
                  onClick={onApplyCustomSpacing}
                >
                  Apply
                </Button>
              </div>
            )}
          </div>
        )}
      </PopoverContent>
    </Popover>
  );
}

function getMediaWidthOptions(nodeName: string): ToolbarMenuOption[] {
  return [
    { value: MEDIA_LAYOUT_NONE, label: "Original" },
    { value: EditorMediaWidth.SMALL, label: "Small" },
    { value: EditorMediaWidth.MEDIUM, label: "Medium" },
    { value: EditorMediaWidth.FULL, label: "Full" },
  ].map((option) => ({
    ...option,
    disabled:
      option.value !== MEDIA_LAYOUT_NONE &&
      !isMediaWidthAllowed(nodeName, option.value as EditorMediaWidth),
  }));
}

function HtmlEditorToolbar({
  editor,
  variant = "simple",
  insertableFields,
  insertableFieldCreator,
  allowImageUpload = false,
  allowVideoUpload = false,
  allowYoutubeEmbed = false,
}: HtmlEditorToolbarProps) {
  const state = useEditorState({
    editor,
    selector: ({ editor }) => {
      if (!editor) {
        return null;
      }

      let heading: string = "paragraph";

      if (editor.isActive("heading", { level: 1 })) {
        heading = "1";
      } else if (editor.isActive("heading", { level: 2 })) {
        heading = "2";
      } else if (editor.isActive("heading", { level: 3 })) {
        heading = "3";
      }
      const activeMarks: string[] = [];

      if (editor.isActive("bold")) {
        activeMarks.push("bold");
      }
      if (editor.isActive("italic")) {
        activeMarks.push("italic");
      }
      if (editor.isActive("underline")) {
        activeMarks.push("underline");
      }
      if (editor.isActive("strike")) {
        activeMarks.push("strike");
      }

      const activeBlocks: string[] = [];

      if (editor.isActive("bulletList")) {
        activeBlocks.push("bulletList");
      }
      if (editor.isActive("orderedList")) {
        activeBlocks.push("orderedList");
      }
      if (editor.isActive("blockquote")) {
        activeBlocks.push("blockquote");
      }

      const selectedMedia = getSelectedMediaNode(editor.state.selection);
      const textStyle = editor.getAttributes("textStyle");

      return {
        heading,
        fontFamily:
          (textStyle.fontFamily as string | undefined) ??
          EDITOR_DEFAULT_FONT_OPTION,
        fontSize:
          (textStyle.fontSize as string | undefined) ??
          EDITOR_DEFAULT_FONT_OPTION,
        activeMarks,
        activeBlocks,
        isLink: editor.isActive("link"),
        linkHref: editor.getAttributes("link").href,
        showMediaPreview: editor.storage.editorMedia.showPreview,
        hasMedia: hasEditorMedia(editor),
        selectedMediaName: selectedMedia?.type.name ?? null,
        mediaAlign:
          (selectedMedia?.attrs.align as EditorMediaAlign | null) ?? null,
        mediaWidth:
          (selectedMedia?.attrs.width as EditorMediaWidth | null) ?? null,
        mediaSpacing: (selectedMedia?.attrs.spacing as number | null) ?? null,
        canUndo: editor.can().undo(),
        canRedo: editor.can().redo(),
      };
    },
  });

  const [linkUrl, setLinkUrl] = React.useState("");
  const [isLinkPopoverOpen, setIsLinkPopoverOpen] = React.useState(false);
  const [pickerMediaType, setPickerMediaType] =
    React.useState<MediaPickerType | null>(null);
  const [youtubeUrl, setYoutubeUrl] = React.useState("");
  const [youtubeError, setYoutubeError] = React.useState<string>();
  const [isYoutubePopoverOpen, setIsYoutubePopoverOpen] = React.useState(false);

  if (!editor || !state) {
    return <></>;
  }

  const isFull = variant === "full";
  const hasMediaTools =
    allowImageUpload || allowVideoUpload || allowYoutubeEmbed;

  const onToggleGroupValueChange = (value: string) => {
    if (!value) {
      return;
    }

    if (value === "paragraph") {
      editor.chain().focus().setParagraph().run();
      return;
    }

    editor
      .chain()
      .focus()
      .toggleHeading({ level: Number(value) as 1 | 2 | 3 })
      .run();
  };

  const onFontFamilyChange = (fontFamily: string) => {
    const chain = editor.chain().focus();
    if (fontFamily === EDITOR_DEFAULT_FONT_OPTION) {
      chain.unsetFontFamily().run();
    } else {
      chain.setFontFamily(fontFamily).run();
    }
  };

  const onFontSizeChange = (fontSize: string) => {
    const chain = editor.chain().focus();
    if (fontSize === EDITOR_DEFAULT_FONT_OPTION) {
      chain.unsetFontSize().run();
    } else {
      chain.setFontSize(fontSize).run();
    }
  };

  const onApplyLink = () => {
    const href = linkUrl.trim();
    const chain = editor.chain().focus().extendMarkRange("link");
    if (href) {
      chain.setLink({ href }).run();
    } else {
      chain.unsetLink().run();
    }
    setIsLinkPopoverOpen(false);
  };

  const pickerNodeName =
    pickerMediaType === MediaType.VIDEO
      ? EditorMediaNode.VIDEO
      : EditorMediaNode.IMAGE;

  const onYoutubePopoverOpenChange = (open: boolean) => {
    setIsYoutubePopoverOpen(open);
    setYoutubeUrl("");
    setYoutubeError(undefined);
  };

  const onEmbedYoutube = () => {
    const embedUrl = getYoutubeEmbedUrl(youtubeUrl);

    if (!embedUrl) {
      setYoutubeError("Enter a valid YouTube video link.");
      return;
    }

    editor
      .chain()
      .focus()
      .insertMedia(EditorMediaNode.YOUTUBE, [{ src: embedUrl }])
      .run();
    onYoutubePopoverOpenChange(false);
  };

  const onMediaLayoutChange = (
    key: Exclude<keyof EditorMediaLayout, "spacing">,
    value: string,
  ) =>
    editor
      .chain()
      .focus()
      .setMediaLayout({
        [key]: value === MEDIA_LAYOUT_NONE ? null : value,
      } as EditorMediaLayout)
      .run();

  const onMediaSelect = ({ added, removedUrls }: MediaPickerSelection) =>
    editor
      .chain()
      .focus()
      .removeMediaBySrc(pickerNodeName, removedUrls)
      .insertMedia(
        pickerNodeName,
        added.map(({ mediaId, fileUrl, fileName, altText }) =>
          pickerNodeName === EditorMediaNode.VIDEO
            ? { mediaId, src: fileUrl, title: altText || fileName }
            : { mediaId, src: fileUrl, alt: altText || fileName },
        ),
      )
      .run();

  return (
    <TooltipProvider>
      <ToolbarScrollArea>
        {isFull && (
          <>
            <ToggleGroup
              type="single"
              size="sm"
              spacing={1}
              value={state.heading}
              onValueChange={onToggleGroupValueChange}
            >
              <ToolbarTooltip label="Paragraph">
                <ToggleGroupItem value="paragraph" aria-label="Paragraph">
                  <Pilcrow />
                </ToggleGroupItem>
              </ToolbarTooltip>
              <ToolbarTooltip label="Heading 1">
                <ToggleGroupItem value="1" aria-label="Heading 1">
                  <Heading1 />
                </ToggleGroupItem>
              </ToolbarTooltip>
              <ToolbarTooltip label="Heading 2">
                <ToggleGroupItem value="2" aria-label="Heading 2">
                  <Heading2 />
                </ToggleGroupItem>
              </ToolbarTooltip>
              <ToolbarTooltip label="Heading 3">
                <ToggleGroupItem value="3" aria-label="Heading 3">
                  <Heading3 />
                </ToggleGroupItem>
              </ToolbarTooltip>
            </ToggleGroup>
            <Separator orientation="vertical" className="h-6" />

            <ToolbarMenu
              label="Font Family"
              icon={Type}
              value={state.fontFamily}
              options={FONT_FAMILY_OPTIONS}
              onValueChange={onFontFamilyChange}
            />
            <ToolbarMenu
              label="Font Size"
              icon={ALargeSmall}
              value={state.fontSize}
              options={FONT_SIZE_OPTIONS}
              onValueChange={onFontSizeChange}
            />
            <Separator orientation="vertical" className="h-6" />
          </>
        )}

        <ToggleGroup
          type="multiple"
          size="sm"
          spacing={1}
          value={state.activeMarks}
        >
          <ToolbarTooltip label="Bold">
            <ToggleGroupItem
              value="bold"
              aria-label="Bold"
              onClick={() => editor.chain().focus().toggleBold().run()}
            >
              <Bold />
            </ToggleGroupItem>
          </ToolbarTooltip>
          <ToolbarTooltip label="Italic">
            <ToggleGroupItem
              value="italic"
              aria-label="Italic"
              onClick={() => editor.chain().focus().toggleItalic().run()}
            >
              <Italic />
            </ToggleGroupItem>
          </ToolbarTooltip>
          <ToolbarTooltip label="Underline">
            <ToggleGroupItem
              value="underline"
              aria-label="Underline"
              onClick={() => editor.chain().focus().toggleUnderline().run()}
            >
              <Underline />
            </ToggleGroupItem>
          </ToolbarTooltip>
          <ToolbarTooltip label="Strikethrough">
            <ToggleGroupItem
              value="strike"
              aria-label="Strikethrough"
              onClick={() => editor.chain().focus().toggleStrike().run()}
            >
              <Strikethrough />
            </ToggleGroupItem>
          </ToolbarTooltip>
        </ToggleGroup>

        <Separator orientation="vertical" className="h-6" />

        <ToggleGroup
          type="multiple"
          size="sm"
          spacing={1}
          value={state.activeBlocks}
        >
          <ToolbarTooltip label="Bullet List">
            <ToggleGroupItem
              value="bulletList"
              aria-label="Bullet List"
              onClick={() => editor.chain().focus().toggleBulletList().run()}
            >
              <List />
            </ToggleGroupItem>
          </ToolbarTooltip>
          <ToolbarTooltip label="Ordered List">
            <ToggleGroupItem
              value="orderedList"
              aria-label="Ordered List"
              onClick={() => editor.chain().focus().toggleOrderedList().run()}
            >
              <ListOrdered />
            </ToggleGroupItem>
          </ToolbarTooltip>
          {isFull && (
            <ToolbarTooltip label="Blockquote">
              <ToggleGroupItem
                value="blockquote"
                aria-label="Blockquote"
                onClick={() => editor.chain().focus().toggleBlockquote().run()}
              >
                <Quote />
              </ToggleGroupItem>
            </ToolbarTooltip>
          )}
        </ToggleGroup>

        <Separator orientation="vertical" className="h-6" />

        <Popover
          open={isLinkPopoverOpen}
          onOpenChange={(open) => {
            setIsLinkPopoverOpen(open);
            if (open) {
              setLinkUrl(state.linkHref ?? "");
            }
          }}
        >
          <ToolbarTooltip label="Link">
            <PopoverTrigger asChild>
              <Toggle size="sm" pressed={state.isLink} aria-label="Link">
                <Link2 />
              </Toggle>
            </PopoverTrigger>
          </ToolbarTooltip>
          <PopoverContent className="w-64">
            <div className="flex flex-col gap-2">
              <Input
                type="url"
                placeholder="https://example.com"
                value={linkUrl}
                onChange={(event) => setLinkUrl(event.target.value)}
              />
              <div className="flex justify-end gap-2">
                {state.isLink && (
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      editor
                        .chain()
                        .focus()
                        .extendMarkRange("link")
                        .unsetLink()
                        .run();
                      setIsLinkPopoverOpen(false);
                    }}
                  >
                    Remove
                  </Button>
                )}
                <Button type="button" size="sm" onClick={onApplyLink}>
                  Apply
                </Button>
              </div>
            </div>
          </PopoverContent>
        </Popover>

        {allowImageUpload && (
          <ToolbarTooltip label="Insert Images">
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              aria-label="Insert Images"
              onClick={() => setPickerMediaType(MediaType.IMAGE)}
            >
              <ImagePlus />
            </Button>
          </ToolbarTooltip>
        )}

        {allowVideoUpload && (
          <ToolbarTooltip label="Insert Videos">
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              aria-label="Insert Videos"
              onClick={() => setPickerMediaType(MediaType.VIDEO)}
            >
              <Video />
            </Button>
          </ToolbarTooltip>
        )}

        {allowYoutubeEmbed && (
          <Popover
            open={isYoutubePopoverOpen}
            onOpenChange={onYoutubePopoverOpenChange}
          >
            <ToolbarTooltip label="Embed YouTube Video">
              <PopoverTrigger asChild>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  aria-label="Embed YouTube Video"
                >
                  <YoutubeIcon />
                </Button>
              </PopoverTrigger>
            </ToolbarTooltip>
            <PopoverContent className="w-80">
              <div className="flex flex-col gap-2">
                <Input
                  type="url"
                  placeholder="https://www.youtube.com/watch?v=..."
                  value={youtubeUrl}
                  aria-invalid={Boolean(youtubeError)}
                  onChange={(event) => {
                    setYoutubeUrl(event.target.value);
                    setYoutubeError(undefined);
                  }}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") {
                      event.preventDefault();
                      onEmbedYoutube();
                    }
                  }}
                />
                {youtubeError && (
                  <p className="text-sm text-destructive">{youtubeError}</p>
                )}
                <div className="flex justify-end">
                  <Button
                    type="button"
                    size="sm"
                    disabled={!youtubeUrl.trim()}
                    onClick={onEmbedYoutube}
                  >
                    Embed
                  </Button>
                </div>
              </div>
            </PopoverContent>
          </Popover>
        )}

        {hasMediaTools && state.hasMedia && (
          <ToolbarTooltip
            label={state.showMediaPreview ? "Hide Previews" : "Show Previews"}
          >
            <Toggle
              size="sm"
              pressed={state.showMediaPreview}
              aria-label="Media Previews"
              onPressedChange={() => editor.commands.toggleMediaPreview()}
            >
              {state.showMediaPreview ? <Eye /> : <EyeOff />}
            </Toggle>
          </ToolbarTooltip>
        )}

        {hasMediaTools && state.hasMedia && (
          <>
            <ToolbarMenu
              label="Media Alignment"
              icon={
                state.mediaAlign
                  ? MEDIA_ALIGN_ICONS[state.mediaAlign]
                  : TextAlignStart
              }
              value={state.mediaAlign ?? MEDIA_LAYOUT_NONE}
              options={MEDIA_ALIGN_OPTIONS}
              emptyMessage={
                state.selectedMediaName ? undefined : MEDIA_LAYOUT_EMPTY_MESSAGE
              }
              onValueChange={(align) => onMediaLayoutChange("align", align)}
            />
            <ToolbarMenu
              label="Media Size"
              icon={Scaling}
              value={state.mediaWidth ?? MEDIA_LAYOUT_NONE}
              options={getMediaWidthOptions(state.selectedMediaName ?? "")}
              emptyMessage={
                state.selectedMediaName ? undefined : MEDIA_LAYOUT_EMPTY_MESSAGE
              }
              onValueChange={(width) => onMediaLayoutChange("width", width)}
            />
            <MediaSpacingMenu
              spacing={state.mediaSpacing}
              emptyMessage={
                state.selectedMediaName ? undefined : MEDIA_LAYOUT_EMPTY_MESSAGE
              }
              onSpacingChange={(spacing) =>
                editor.chain().focus().setMediaLayout({ spacing }).run()
              }
            />
          </>
        )}

        {pickerMediaType && (
          <MediaPickerModal
            isOpen
            mediaType={pickerMediaType}
            onClose={() => setPickerMediaType(null)}
            onSelect={onMediaSelect}
            defaultSelectedUrls={getEditorMediaSources(editor, pickerNodeName)}
            multiple
          />
        )}

        {insertableFieldCreator && (
          <>
            <Separator orientation="vertical" className="h-6" />
            <InsertFieldMenu
              editor={editor}
              insertableFields={insertableFields}
              creator={insertableFieldCreator}
            />
          </>
        )}

        {!insertableFieldCreator &&
          insertableFields &&
          Object.keys(insertableFields).length > 0 && (
            <>
              <Separator orientation="vertical" className="h-6" />

              <ActionMenu
                icon={Variable}
                ariaLabel="Insert Field"
                align="start"
                tooltip="Insert Field"
                options={Object.entries(insertableFields).map(
                  ([fieldPath, fieldLabel]) => ({
                    label: fieldLabel,
                    onClick: () =>
                      editor
                        .chain()
                        .focus()
                        .insertFieldChip({ fieldPath, fieldLabel })
                        .run(),
                  }),
                )}
              />
            </>
          )}

        <Separator orientation="vertical" className="h-6" />

        <div className="flex items-center gap-1">
          <ToolbarTooltip label="Undo">
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              aria-label="Undo"
              disabled={!state.canUndo}
              onClick={() => editor.chain().focus().undo().run()}
            >
              <Undo2 />
            </Button>
          </ToolbarTooltip>
          <ToolbarTooltip label="Redo">
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              aria-label="Redo"
              disabled={!state.canRedo}
              onClick={() => editor.chain().focus().redo().run()}
            >
              <Redo2 />
            </Button>
          </ToolbarTooltip>
        </div>
      </ToolbarScrollArea>
    </TooltipProvider>
  );
}

export { HtmlEditorToolbar };
