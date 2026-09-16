"use client";

import { ColumnDef } from "@tanstack/react-table";
import { Pencil, Trash } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

import {
  ActionMenu,
  CommonPagination,
  CommonTable,
  ConfirmModal,
  TableHeader,
} from "@/components/common";
import { LanguageModal } from "@/app/(home)/master-management/language/language-modal";

import { deleteLanguage } from "@/lib/api/master-management/languages";
import { Language } from "@/lib/schemas/master-management/language";
import { ActionOption } from "@/lib/types";
import { getApiMessage } from "@/lib/utils";
import { useQueryParams } from "@/hooks/use-search-params";
import { useTable } from "@/hooks/use-table";

function getLanguageColumns(
  onEdit: (language: Language) => void,
  onDelete: (language: Language) => void,
): ColumnDef<Language>[] {
  return [
    {
      accessorKey: "name",
      header: "Language Name",
      enableSorting: true,
    },
    {
      id: "actions",
      cell: ({ row }) => {
        const language = row.original;
        const actions: ActionOption[] = [
          {
            label: "Edit",
            icon: Pencil,
            onClick: () => onEdit(language),
            disabled: false,
          },
          {
            label: "Delete",
            icon: Trash,
            onClick: () => onDelete(language),
            variant: "destructive",
            disabled: false,
          },
        ];

        return <ActionMenu options={actions} />;
      },
    },
  ];
}

interface LanguageListProps {
  response: ApiPaginationResponse<Language[]>;
}

export function LanguageList({ response }: LanguageListProps) {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [selectedLanguage, setSelectedLanguage] = useState<Language>();
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState<boolean>(false);
  const [isDeleteLoading, setIsDeleteLoading] = useState<boolean>(false);

  const router = useRouter();

  const { searchParams, setParams } = useQueryParams();
  const total = response.total;

  const page = searchParams.get("page");
  const limit = searchParams.get("limit");
  const errorMessage = !response.success ? getApiMessage(response) : undefined;

  const handleClose = () => {
    setIsOpen(false);
    setIsDeleteModalOpen(false);
    setSelectedLanguage(undefined);
  };

  const onEdit = (language: Language) => {
    setSelectedLanguage(language);
    setIsOpen(true);
  };

  const onDelete = (language: Language) => {
    setSelectedLanguage(language);
    setIsDeleteModalOpen(true);
  };

  const onDeleteConfirm = async () => {
    setIsDeleteLoading(true);
    if (selectedLanguage) {
      const response = await deleteLanguage(selectedLanguage);

      if (response.success) {
        toast.success(response.message);
        handleClose();
        router.refresh();
      } else {
        toast.error(response.message);
      }
    }
    setIsDeleteLoading(false);
  };

  const columns = getLanguageColumns(onEdit, onDelete);

  const table = useTable<Language>(response.data || [], columns);

  return (
    <div className="space-y-4">
      <TableHeader
        subtitle="Manage supported languages"
        addLabel="Add Language"
        onAdd={() => setIsOpen(true)}
        onSearch={(query) => setParams({ search: query })}
      />
      <CommonTable<Language> table={table} errorMessage={errorMessage} />

      <LanguageModal
        defaultValues={selectedLanguage}
        isOpen={isOpen}
        onClose={handleClose}
      />

      <CommonPagination total={total} page={page} limit={limit} />

      <ConfirmModal
        title="Delete this Language?"
        subtitle="Are you sure you want to delete this Language?"
        isOpen={isDeleteModalOpen}
        onClose={handleClose}
        onConfirm={onDeleteConfirm}
        variant="destructive"
        isLoading={isDeleteLoading}
      />
    </div>
  );
}
