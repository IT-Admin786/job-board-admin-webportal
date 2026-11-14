"use client";

import { type Editor } from "@tiptap/react";
import { Plus, Variable } from "lucide-react";
import * as React from "react";

import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Separator } from "@/components/ui/separator";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

import {
  InsertableFieldCreator,
  InsertableFieldLabels,
  InsertFieldHandler,
} from "@/lib/types/common-components";

interface InsertFieldMenuProps {
  editor?: Editor;
  onInsert?: InsertFieldHandler;
  insertableFields?: InsertableFieldLabels;
  creator: InsertableFieldCreator;
}

export function InsertFieldMenu({
  editor,
  onInsert,
  insertableFields = {},
  creator,
}: InsertFieldMenuProps) {
  const [isOpen, setIsOpen] = React.useState(false);

  const fieldEntries = Object.entries(insertableFields);

  const insertField: InsertFieldHandler = (fieldPath, fieldLabel) => {
    if (onInsert) {
      onInsert(fieldPath, fieldLabel);
      return;
    }

    editor?.chain().focus().insertFieldChip({ fieldPath, fieldLabel }).run();
  };

  const onInsertExisting = (fieldPath: string, fieldLabel: string) => {
    insertField(fieldPath, fieldLabel);
    setIsOpen(false);
  };

  const onAddNew = () => {
    setIsOpen(false);
    creator.onAddNew(insertField);
  };

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <PopoverTrigger asChild>
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                aria-label="Insert Field"
              >
                <Variable />
              </Button>
            </PopoverTrigger>
          </TooltipTrigger>
          <TooltipContent>Insert Field</TooltipContent>
        </Tooltip>
      </TooltipProvider>

      <PopoverContent align="start" className="w-64 p-2">
        {fieldEntries.length > 0 && (
          <>
            <div className="px-2 py-1.5 text-xs font-medium text-muted-foreground">
              Insert existing
            </div>
            <div className="flex max-h-48 flex-col overflow-y-auto">
              {fieldEntries.map(([fieldPath, fieldLabel]) => (
                <Button
                  key={fieldPath}
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="justify-start font-normal"
                  onClick={() => onInsertExisting(fieldPath, fieldLabel)}
                >
                  <Variable className="text-muted-foreground" />
                  {fieldLabel}
                </Button>
              ))}
            </div>
            <Separator className="my-2" />
          </>
        )}

        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="w-full justify-start font-normal text-primary"
          onClick={onAddNew}
        >
          <Plus />
          {creator.label}
        </Button>
      </PopoverContent>
    </Popover>
  );
}
