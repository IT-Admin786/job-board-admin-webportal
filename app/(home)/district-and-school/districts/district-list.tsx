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
import { DistrictModal } from "@/app/(home)/district-and-school/districts/district-modal";

import { deleteDistrict } from "@/lib/api/district-and-school/districts";
import { District } from "@/lib/schemas/district-and-school/district";
import { ActionOption } from "@/lib/types/common";
import { getApiMessage } from "@/lib/utils/common";
import { useQueryParams } from "@/hooks/use-search-params";
import { useTable } from "@/hooks/use-table";

function getDistrictColumns(
  onEdit: (district: District) => void,
  onDelete: (district: District) => void,
): ColumnDef<District>[] {
  return [
    {
      accessorKey: "name",
      header: "Name",
    },
    {
      accessorKey: "address.addressLine1",
      header: "Address",
    },
    {
      accessorKey: "address.city",
      header: "City",
    },
    {
      accessorKey: "address.state",
      header: "State",
    },
    {
      accessorKey: "address.zipCode",
      header: "Zip Code",
    },
    {
      id: "actions",
      cell: ({ row }) => {
        const district = row.original;
        const actions: ActionOption[] = [
          {
            label: "Edit",
            icon: Pencil,
            onClick: () => onEdit(district),
          },
          {
            label: "Delete",
            icon: Trash,
            onClick: () => onDelete(district),
            variant: "destructive",
          },
        ];

        return <ActionMenu options={actions} />;
      },
    },
  ];
}

interface DistrictListProps {
  response: ApiPaginationResponse<District[]>;
}

export function DistrictList({ response }: DistrictListProps) {
  const router = useRouter();

  const { searchParams, setParams } = useQueryParams();
  const total = response.total;

  const page = searchParams.get("page");
  const limit = searchParams.get("limit");
  const errorMessage = !response.success ? getApiMessage(response) : undefined;

  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [selectedDistrict, setSelectedDistrict] = useState<District>();
  const [isDeleteLoading, setIsDeleteLoading] = useState<boolean>(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState<boolean>(false);

  const handleClose = () => {
    setIsOpen(false);
    setIsDeleteModalOpen(false);
    setSelectedDistrict(undefined);
  };

  const onEdit = (district: District) => {
    setSelectedDistrict(district);
    setIsOpen(true);
  };

  const onDelete = (district: District) => {
    setSelectedDistrict(district);
    setIsDeleteModalOpen(true);
  };

  const onDeleteConfirm = async () => {
    setIsDeleteLoading(true);
    if (selectedDistrict) {
      const response = await deleteDistrict(selectedDistrict);

      if (response.success) {
        toast.success(getApiMessage(response));
        handleClose();
        router.refresh();
      } else {
        toast.error(getApiMessage(response));
      }
    }
    setIsDeleteLoading(false);
  };

  const columns = getDistrictColumns(onEdit, onDelete);
  const table = useTable<District>(response.data || [], columns);

  return (
    <div className="space-y-4">
      <TableHeader
        subtitle="Manage districts here"
        addLabel="Add District"
        onAdd={() => setIsOpen(true)}
        onSearch={(query) => setParams({ search: query })}
      />

      <CommonTable<District> table={table} errorMessage={errorMessage} />

      <DistrictModal
        defaultValues={selectedDistrict}
        isOpen={isOpen}
        onClose={handleClose}
      />

      <CommonPagination total={total} page={page} limit={limit} />
      <ConfirmModal
        title="Delete this District?"
        subtitle="Are you sure you want to delete this district?"
        isOpen={isDeleteModalOpen}
        onClose={handleClose}
        onConfirm={onDeleteConfirm}
        variant="destructive"
        isLoading={isDeleteLoading}
      />
    </div>
  );
}
