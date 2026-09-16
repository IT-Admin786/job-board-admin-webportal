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
import { CertificationAreaTypeModal } from "@/app/(home)/master-management/certification-area-type/certification-area-type-modal";

import { deleteCertificationAreaType } from "@/lib/api/master-management/certification-area-types";
import { CertificationAreaType } from "@/lib/schemas/master-management/certification-area-type";
import { ActionOption } from "@/lib/types";
import { getApiMessage } from "@/lib/utils";
import { useQueryParams } from "@/hooks/use-search-params";
import { useTable } from "@/hooks/use-table";

function getCertificationAreaTypeColumns(
  onEdit: (certificationAreaType: CertificationAreaType) => void,
  onDelete: (certificationAreaType: CertificationAreaType) => void,
): ColumnDef<CertificationAreaType>[] {
  return [
    {
      accessorKey: "name",
      header: "Name",
      enableSorting: true,
    },
    {
      id: "actions",
      cell: ({ row }) => {
        const certificationAreaType = row.original;
        const actions: ActionOption[] = [
          {
            label: "Edit",
            icon: Pencil,
            onClick: () => onEdit(certificationAreaType),
            disabled: false,
          },
          {
            label: "Delete",
            icon: Trash,
            onClick: () => onDelete(certificationAreaType),
            variant: "destructive",
            disabled: false,
          },
        ];

        return <ActionMenu options={actions} />;
      },
    },
  ];
}

interface CertificationAreaTypeListProps {
  response: ApiPaginationResponse<CertificationAreaType[]>;
}

export function CertificationAreaTypeList({
  response,
}: CertificationAreaTypeListProps) {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [selectedCertificationAreaType, setSelectedCertificationAreaType] =
    useState<CertificationAreaType>();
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
    setSelectedCertificationAreaType(undefined);
  };

  const onEdit = (certificationAreaType: CertificationAreaType) => {
    setSelectedCertificationAreaType(certificationAreaType);
    setIsOpen(true);
  };

  const onDelete = (certificationAreaType: CertificationAreaType) => {
    setSelectedCertificationAreaType(certificationAreaType);
    setIsDeleteModalOpen(true);
  };

  const onDeleteConfirm = async () => {
    setIsDeleteLoading(true);
    if (selectedCertificationAreaType) {
      const response = await deleteCertificationAreaType(
        selectedCertificationAreaType,
      );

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

  const columns = getCertificationAreaTypeColumns(onEdit, onDelete);

  const table = useTable<CertificationAreaType>(response.data || [], columns);

  return (
    <div className="space-y-4">
      <TableHeader
        subtitle="Manage certification area types"
        addLabel="Add Certification Area Type"
        onAdd={() => setIsOpen(true)}
        onSearch={(query) => setParams({ search: query })}
      />

      <CommonTable<CertificationAreaType>
        table={table}
        errorMessage={errorMessage}
      />

      <CertificationAreaTypeModal
        defaultValues={selectedCertificationAreaType}
        isOpen={isOpen}
        onClose={handleClose}
      />

      <CommonPagination total={total} page={page} limit={limit} />

      <ConfirmModal
        title="Delete this Certification Area Type?"
        subtitle="Are you sure you want to delete this Certification Area Type?"
        isOpen={isDeleteModalOpen}
        onClose={handleClose}
        onConfirm={onDeleteConfirm}
        variant="destructive"
        isLoading={isDeleteLoading}
      />
    </div>
  );
}
