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
import { CertificationAreaModal } from "@/app/(home)/master-management/certification-areas/certification-areas-modal";

import { deleteCertificationArea } from "@/lib/api/master-management/certification-areas";
import { ApiCertificationArea } from "@/lib/schemas/master-management/certification-area";
import { ActionOption } from "@/lib/types/common";
import { getApiMessage } from "@/lib/utils/common";
import { useQueryParams } from "@/hooks/use-search-params";
import { useTable } from "@/hooks/use-table";

function getCertificationAreaColumns(
  onEdit: (certificationArea: ApiCertificationArea) => void,
  onDelete: (certificationArea: ApiCertificationArea) => void,
): ColumnDef<ApiCertificationArea>[] {
  return [
    {
      accessorKey: "name",
      header: "Name",
      enableSorting: true,
    },
    {
      id: "actions",
      cell: ({ row }) => {
        const certificationArea = row.original;
        const actions: ActionOption[] = [
          {
            label: "Edit",
            icon: Pencil,
            onClick: () => onEdit(certificationArea),
            disabled: false,
          },
          {
            label: "Delete",
            icon: Trash,
            onClick: () => onDelete(certificationArea),
            variant: "destructive",
            disabled: false,
          },
        ];

        return <ActionMenu options={actions} />;
      },
    },
  ];
}

interface CertificationAreaListProps {
  response: ApiPaginationResponse<ApiCertificationArea[]>;
}

export function CertificationAreaList({
  response,
}: CertificationAreaListProps) {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [selectedCertificationArea, setSelectedCertificationArea] =
    useState<ApiCertificationArea>();
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState<boolean>(false);
  const [isDeleteLoading, setIsDeleteLoading] = useState<boolean>(false);

  const router = useRouter();

  const { searchParams, setParams } = useQueryParams();
  const total = response.total;

  const page = searchParams.get("page");
  const limit = searchParams.get("limit");
  const errorMessage = !response.success ? getApiMessage(response) : undefined;

  const handleOnClose = () => {
    setIsOpen(false);
    setIsDeleteModalOpen(false);
    setSelectedCertificationArea(undefined);
  };

  const onEdit = (certificationArea: ApiCertificationArea) => {
    setSelectedCertificationArea(certificationArea);
    setIsOpen(true);
  };

  const onDelete = (certificationArea: ApiCertificationArea) => {
    setSelectedCertificationArea(certificationArea);
    setIsDeleteModalOpen(true);
  };

  const onDeleteConfirm = async () => {
    setIsDeleteLoading(true);
    if (selectedCertificationArea) {
      const response = await deleteCertificationArea(selectedCertificationArea);

      if (response.success) {
        toast.success(getApiMessage(response));
        handleOnClose();
        router.refresh();
      } else {
        toast.error(getApiMessage(response));
      }
    }
    setIsDeleteLoading(false);
  };

  const columns = getCertificationAreaColumns(onEdit, onDelete);

  const table = useTable<ApiCertificationArea>(response?.data || [], columns);

  return (
    <div className="space-y-4">
      <TableHeader
        addLabel="Add Certification Area"
        subtitle="Manage certification areas here"
        onAdd={() => setIsOpen(true)}
        onSearch={(query) => setParams({ search: query })}
      />

      <CommonTable<ApiCertificationArea>
        table={table}
        errorMessage={errorMessage}
      />

      <CertificationAreaModal
        defaultValues={selectedCertificationArea}
        isOpen={isOpen}
        onClose={handleOnClose}
      />
      <CommonPagination total={total} page={page} limit={limit} />

      <ConfirmModal
        title="Delete this certification area?"
        subtitle="Are you sure you want to delete this certification area?"
        isOpen={isDeleteModalOpen}
        onClose={handleOnClose}
        onConfirm={onDeleteConfirm}
        variant="destructive"
        isLoading={isDeleteLoading}
      />
    </div>
  );
}
