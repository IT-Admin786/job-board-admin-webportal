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
import { AddressModal } from "@/app/(home)/district-and-school/address/address-modal";

import { deleteAddress } from "@/lib/api/district-and-school";
import { Address } from "@/lib/schemas/district-and-school/address";
import { ActionOption } from "@/lib/types/common";
import { getApiMessage } from "@/lib/utils/common";
import { useQueryParams } from "@/hooks/use-search-params";
import { useTable } from "@/hooks/use-table";

function getAddressColumns(
  onEdit: (address: Address) => void,
  onDelete: (address: Address) => void,
): ColumnDef<Address>[] {
  return [
    {
      accessorKey: "addressLine1",
      header: "Address Line 1",
    },
    {
      accessorKey: "zipCode",
      header: "Zip Code",
    },
    {
      accessorKey: "country",
      header: "Country",
    },
    {
      accessorKey: "countryCode",
      header: "Country Code",
    },
    {
      accessorKey: "stateCode",
      header: "State Code",
    },
    {
      accessorKey: "state",
      header: "State",
    },
    {
      accessorKey: "city",
      header: "City",
    },
    {
      id: "actions",
      cell: ({ row }) => {
        const address = row.original;
        const actions: ActionOption[] = [
          {
            label: "Edit",
            icon: Pencil,
            onClick: () => onEdit(address),
          },
          {
            label: "Delete",
            icon: Trash,
            onClick: () => onDelete(address),
            variant: "destructive",
          },
        ];

        return <ActionMenu options={actions} />;
      },
    },
  ];
}

interface AddressListProps {
  response: ApiPaginationResponse<Address[]>;
}

export function AddressList({ response }: AddressListProps) {
  const router = useRouter();

  const { searchParams, setParams } = useQueryParams();
  const total = response.total;

  const page = searchParams.get("page");
  const limit = searchParams.get("limit");
  const errorMessage = !response.success ? getApiMessage(response) : undefined;

  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [selectedAddress, setSelectedAddress] = useState<Address>();
  const [isDeleteLoading, setIsDeleteLoading] = useState<boolean>(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState<boolean>(false);

  const handleClose = () => {
    setIsOpen(false);
    setIsDeleteModalOpen(false);
    setSelectedAddress(undefined);
  };

  const onEdit = (address: Address) => {
    setSelectedAddress(address);
    setIsOpen(true);
  };

  const onDelete = (address: Address) => {
    setSelectedAddress(address);
    setIsDeleteModalOpen(true);
  };

  const onDeleteConfirm = async () => {
    setIsDeleteLoading(true);
    if (selectedAddress) {
      const response = await deleteAddress(selectedAddress);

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

  const columns = getAddressColumns(onEdit, onDelete);
  const table = useTable<Address>(response.data || [], columns);

  return (
    <div className="space-y-4">
      <TableHeader
        subtitle="Manage addresses here"
        addLabel="Add Address"
        onAdd={() => setIsOpen(true)}
        onSearch={(query) => setParams({ search: query })}
      />

      <CommonTable<Address> table={table} errorMessage={errorMessage} />

      <AddressModal
        defaultValues={selectedAddress}
        isOpen={isOpen}
        onClose={handleClose}
      />

      <CommonPagination total={total} page={page} limit={limit} />
      <ConfirmModal
        title="Delete this Address?"
        subtitle="Are you sure you want to delete this address?"
        isOpen={isDeleteModalOpen}
        onClose={handleClose}
        onConfirm={onDeleteConfirm}
        variant="destructive"
        isLoading={isDeleteLoading}
      />
    </div>
  );
}
