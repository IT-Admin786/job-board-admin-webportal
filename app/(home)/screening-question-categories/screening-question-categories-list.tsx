"use client";

import { useMutation } from "@tanstack/react-query";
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
  StatusFilter,
  TableHeader,
} from "@/components/common";
import { SwitchInput } from "@/components/common/switch-input";
import { ScreeningQuestionCategoryModal } from "@/app/(home)/screening-question-categories/screening-question-category-modal";

import {
  activateScreeningQuestionCategory,
  deactivateScreeningQuestionCategory,
  deleteScreeningQuestionCategory,
} from "@/lib/api/job-and-applications/screening-question-categories";
import { ApiScreeningQuestionCategory } from "@/lib/schemas/jobs-and-applications/screening-question-category";
import { ActionOption } from "@/lib/types/common";
import { getApiMessage } from "@/lib/utils/common";
import { useQueryParams } from "@/hooks/use-search-params";
import { useTable } from "@/hooks/use-table";

function getScreeningQuestionCategoryColumns(
  onEdit: (category: ApiScreeningQuestionCategory) => void,
  onDelete: (category: ApiScreeningQuestionCategory) => void,
  onToggleStatus: (category: ApiScreeningQuestionCategory) => void,
): ColumnDef<ApiScreeningQuestionCategory>[] {
  return [
    {
      accessorKey: "name",
      header: "Name",
      enableSorting: true,
    },
    {
      accessorKey: "deactivatedAt",
      header: "Status",
      enableSorting: false,
      cell: ({ row }) => {
        const isDeactivated = Boolean(row.original.deactivatedAt);

        return (
          <SwitchInput
            aria-label="Toggle question category status"
            startLabel={isDeactivated ? "Inactive" : "Active"}
            checked={!isDeactivated}
            onCheckedChange={() => onToggleStatus(row.original)}
          />
        );
      },
    },
    {
      id: "actions",
      cell: ({ row }) => {
        const category = row.original;
        const actions: ActionOption[] = [
          {
            label: "Edit",
            icon: Pencil,
            onClick: () => onEdit(category),
          },
          {
            label: "Delete",
            icon: Trash,
            onClick: () => onDelete(category),
            variant: "destructive",
          },
        ];

        return <ActionMenu options={actions} />;
      },
    },
  ];
}

interface ScreeningQuestionCategoryListProps {
  response: ApiPaginationResponse<ApiScreeningQuestionCategory[]>;
}

export function ScreeningQuestionCategoryList({
  response,
}: ScreeningQuestionCategoryListProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] =
    useState<ApiScreeningQuestionCategory>();
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isStatusModalOpen, setIsStatusModalOpen] = useState(false);

  const router = useRouter();
  const { searchParams, setParams } = useQueryParams();

  const page = searchParams.get("page");
  const limit = searchParams.get("limit");
  const errorMessage = !response.success ? getApiMessage(response) : undefined;

  const onSearch = (query: string) => {
    if (query === (searchParams.get("search") ?? "")) return;
    setParams({ search: query, page: "" });
  };

  const handleOnClose = () => {
    setIsOpen(false);
    setIsDeleteModalOpen(false);
    setIsStatusModalOpen(false);
    setSelectedCategory(undefined);
  };

  const handleActionResponse = (actionResponse: ApiResponse) => {
    if (!actionResponse.success) {
      toast.error(getApiMessage(actionResponse));
      return;
    }
    toast.success(getApiMessage(actionResponse));
    handleOnClose();
    router.refresh();
  };

  const { mutate: deleteCategory, isPending: isDeleting } = useMutation({
    mutationFn: deleteScreeningQuestionCategory,
    onSuccess: handleActionResponse,
  });

  const { mutate: toggleCategoryStatus, isPending: isTogglingStatus } =
    useMutation({
      mutationFn: ({
        screeningQuestionCategoryId,
        deactivatedAt,
      }: ApiScreeningQuestionCategory) =>
        deactivatedAt
          ? activateScreeningQuestionCategory(screeningQuestionCategoryId)
          : deactivateScreeningQuestionCategory(screeningQuestionCategoryId),
      onSuccess: handleActionResponse,
    });

  const onDeleteConfirm = () => {
    if (!selectedCategory) return;
    deleteCategory(selectedCategory.screeningQuestionCategoryId);
  };

  const onToggleStatusConfirm = () => {
    if (!selectedCategory) return;
    toggleCategoryStatus(selectedCategory);
  };

  const columns = getScreeningQuestionCategoryColumns(
    (category) => {
      setSelectedCategory(category);
      setIsOpen(true);
    },
    (category) => {
      setSelectedCategory(category);
      setIsDeleteModalOpen(true);
    },
    (category) => {
      setSelectedCategory(category);
      setIsStatusModalOpen(true);
    },
  );
  const table = useTable<ApiScreeningQuestionCategory>(
    response.data || [],
    columns,
  );

  const statusModalLabel = selectedCategory?.deactivatedAt
    ? "Activate"
    : "Deactivate";

  return (
    <div className="space-y-4">
      <TableHeader
        addLabel="Add Question Category"
        subtitle="Manage screening question categories here"
        onAdd={() => setIsOpen(true)}
        onSearch={onSearch}
      >
        <StatusFilter />
      </TableHeader>

      <CommonTable<ApiScreeningQuestionCategory>
        table={table}
        errorMessage={errorMessage}
      />

      {isOpen && (
        <ScreeningQuestionCategoryModal
          defaultValues={selectedCategory}
          isOpen={isOpen}
          onClose={handleOnClose}
        />
      )}
      <CommonPagination total={response.total} page={page} limit={limit} />

      <ConfirmModal
        title="Delete this question category?"
        subtitle="Are you sure you want to delete this screening question category?"
        isOpen={isDeleteModalOpen}
        onClose={handleOnClose}
        onConfirm={onDeleteConfirm}
        variant="destructive"
        isLoading={isDeleting}
      />

      <ConfirmModal
        title={`${statusModalLabel} this question category?`}
        subtitle={`Are you sure you want to ${statusModalLabel.toLowerCase()} this screening question category?`}
        confirmLabel={statusModalLabel}
        isOpen={isStatusModalOpen}
        onClose={handleOnClose}
        onConfirm={onToggleStatusConfirm}
        variant={selectedCategory?.deactivatedAt ? "default" : "destructive"}
        isLoading={isTogglingStatus}
      />
    </div>
  );
}
