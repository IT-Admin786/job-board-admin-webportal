"use client";

import { X } from "lucide-react";
import { useState } from "react";

import { SelectWithLabel } from "@/components/common";
import { TagModal } from "@/components/features";
import { Badge } from "@/components/ui/badge";

import { getTagsClient } from "@/lib/api/blog-management/tags";
import { BlogTag, Tag } from "@/lib/schemas/blogs";
import { SelectOption } from "@/lib/types";
import { StatusEnum } from "@/lib/types/common";
import { useApiSelect } from "@/hooks/use-api-select";

interface BlogTagsFieldProps {
  value: BlogTag[];
  onChange: (tags: BlogTag[]) => void;
  disabled?: boolean;
  containerClassName?: string;
}

export function BlogTagsField({
  value,
  onChange,
  disabled = false,
  containerClassName,
}: BlogTagsFieldProps) {
  const [isTagModalOpen, setIsTagModalOpen] = useState(false);

  const {
    data: tags = [],
    selectOptions,
    isLoading,
    isFetching,
    debouncedSearch,
    setSearch,
    onScroll,
    refetch,
  } = useApiSelect<Tag>({
    queryKey: ["blog-tags-dropdown"],
    fetchFunction: (query) =>
      getTagsClient({ ...query, status: StatusEnum.ACTIVE }),
    objectToSelectOption: (tag) => ({ label: tag.name, value: tag.tagId }),
  });

  const selectedTagIds = new Set(value.map((tag) => tag.tagId));
  const availableOptions = selectOptions.filter(
    (option) => !selectedTagIds.has(String(option.value)),
  );

  const onSelectTag = (option: SelectOption | null) => {
    const tag = tags.find((item) => item.tagId === option?.value);

    if (!tag || selectedTagIds.has(tag.tagId)) return;

    onChange([...value, tag]);
  };

  const onTagCreated = (tag: Tag) => {
    onChange([...value, tag]);
    setSearch("");
    refetch();
  };

  const onRemoveTag = (tagId: string) => {
    onChange(value.filter((tag) => tag.tagId !== tagId));
  };

  return (
    <div className={containerClassName}>
      <SelectWithLabel
        label="Tags"
        placeholder="Search or add tags"
        emptyText="No Tags Found"
        loadingText="Loading Tags..."
        isLoading={isLoading}
        isFetching={isFetching}
        comboboxProps={{
          items: availableOptions,
          filteredItems: availableOptions,
          onInputValueChange: setSearch,
          value: null,
          onValueChange: onSelectTag,
          disabled: isLoading || disabled,
        }}
        comboboxListProps={{ onScroll, className: "max-h-40" }}
        comboInputProps={{ showClear: false }}
        onAddNew={() => setIsTagModalOpen(true)}
        addNewLabel="Add New Tag"
      />
      {value.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {value.map((tag) => (
            <Badge key={tag.tagId} variant="secondary" className="h-6 pr-1">
              #{tag.name}
              <button
                type="button"
                aria-label={`Remove #${tag.name}`}
                onClick={() => onRemoveTag(tag.tagId)}
                disabled={disabled}
                className="rounded-full hover:text-ring"
              >
                <X className="size-3" />
              </button>
            </Badge>
          ))}
        </div>
      )}
      <TagModal
        isOpen={isTagModalOpen}
        onClose={() => setIsTagModalOpen(false)}
        defaultName={debouncedSearch.trim()}
        onCreated={onTagCreated}
      />
    </div>
  );
}
