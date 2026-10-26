"use client";

import { useState } from "react";

import { RemovableBadge, SelectWithLabel } from "@/components/common";
import { TagModal } from "@/components/features";

import { getTagsClient } from "@/lib/api/blog-management/tags";
import { BlogTag, Tag } from "@/lib/schemas/blogs";
import { SelectOption } from "@/lib/types";
import { StatusEnum } from "@/lib/types/common";
import { useApiSelect } from "@/hooks/use-api-select";

interface BlogTagsFieldProps {
  value: BlogTag[];
  onChange: (tags: BlogTag[]) => void;
  disabled?: boolean;
  error?: string;
  containerClassName?: string;
}

export function BlogTagsField({
  value,
  onChange,
  disabled = false,
  error,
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
        error={error}
        required
      />
      {value.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {value.map((tag) => (
            <RemovableBadge
              key={tag.tagId}
              label={`#${tag.name}`}
              onRemove={() => onRemoveTag(tag.tagId)}
              disabled={disabled}
            />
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
