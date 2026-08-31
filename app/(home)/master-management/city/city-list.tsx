"use client";

import { ColumnDef } from "@tanstack/react-table";
import { Pencil, Trash } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

import {
  ActionMenu,
  ActionOption,
  CommonPagination,
  CommonTable,
  ConfirmModal,
  StatusFilter,
  TableHeader,
} from "@/components/common";
import { SwitchInput } from "@/components/common/switch-input";
import { CitiesModal } from "@/app/(home)/master-management/city/city-modal";

import {
  activateCity,
  deactivateCity,
  deleteCity,
} from "@/lib/api/master-management/city";
import { City } from "@/lib/schemas/master-management";
import { getApiMessage } from "@/lib/utils";
import { useQueryParams } from "@/hooks/use-search-params";
import { useTable } from "@/hooks/use-table";

function getCityColumns(
  onEdit: (city: City) => void,
  onDelete: (city: City) => void,
  onToggleStatus: (city: City) => void,
): ColumnDef<City>[] {
  return [
    {
      accessorKey: "name",
      header: "Name",
    },
    {
      accessorKey: "code",
      header: "Code",
    },
    {
      accessorKey: "stateId",
      header: "State ID",
    },
    {
      accessorKey: "deactivatedAt",
      header: "Status",
      enableSorting: false,
      cell: ({ cell, row }) => {
        const isDeactivated = cell.getValue() ? true : false;

        return (
          <SwitchInput
            label=""
            aria-label="Toggle city status"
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
        const city = row.original;
        const actions: ActionOption[] = [
          {
            label: "Edit",
            icon: Pencil,
            onClick: () => onEdit(city),
          },
          {
            label: "Delete",
            icon: Trash,
            onClick: () => onDelete(city),
            variant: "destructive",
            disabled: false,
          },
        ];
        return <ActionMenu options={actions} />;
      },
    },
  ];
}

interface CityListTableProps {
  response: ApiPaginationResponse<City[]>;
}

export function CityList({ response }: CityListTableProps) {
  const router = useRouter();

  const { searchParams, setParams } = useQueryParams();
  const total = response.total;

  const page = searchParams.get("page");
  const limit = searchParams.get("limit");
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [selectedCity, setSelectedCity] = useState<City>();
  const [isDeleteLoading, setIsDeleteLoading] = useState<boolean>(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState<boolean>(false);
  const [isStatusModalOpen, setIsStatusModalOpen] = useState<boolean>(false);
  const [isStatusLoading, setIsStatusLoading] = useState<boolean>(false);

  const handleClose = () => {
    setIsOpen(false);
    setIsDeleteModalOpen(false);
    setIsStatusModalOpen(false);
    setSelectedCity(undefined);
  };

  const onEdit = (city: City) => {
    setSelectedCity(city);
    setIsOpen(true);
  };

  const onDelete = (city: City) => {
    setSelectedCity(city);
    setIsDeleteModalOpen(true);
  };

  const onDeleteConfirm = async () => {
    setIsDeleteLoading(true);
    if (selectedCity) {
      const response = await deleteCity(selectedCity);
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

  const onToggleStatus = (city: City) => {
    setSelectedCity(city);
    setIsStatusModalOpen(true);
  };

  const onToggleStatusConfirm = async () => {
    if (!selectedCity) {
      return;
    }

    setIsStatusLoading(true);
    const response = selectedCity.deactivatedAt
      ? await activateCity(selectedCity.cityId)
      : await deactivateCity(selectedCity.cityId);

    if (response.success) {
      toast.success(getApiMessage(response));
      handleClose();
      router.refresh();
    } else {
      toast.error(getApiMessage(response));
    }
    setIsStatusLoading(false);
  };

  const columns = getCityColumns(onEdit, onDelete, onToggleStatus);
  const table = useTable<City>(response.data || [], columns);

  return (
    <div className="space-y-4">
      <TableHeader
        subtitle="Manage cities here"
        addLabel="Add City"
        onAdd={() => setIsOpen(true)}
        onSearch={(query) => setParams({ search: query })}
      >
        <StatusFilter />
      </TableHeader>

      <CommonTable<City> table={table} />

      <CitiesModal
        defaultValues={selectedCity}
        isOpen={isOpen}
        onClose={handleClose}
      />

      <CommonPagination total={total} page={page} limit={limit} />
      <ConfirmModal
        title="Delete this City?"
        subtitle="Are you sure you want to delete this City?"
        isOpen={isDeleteModalOpen}
        onClose={handleClose}
        onConfirm={onDeleteConfirm}
        variant="destructive"
        isLoading={isDeleteLoading}
      />

      <ConfirmModal
        title={
          selectedCity?.deactivatedAt
            ? "Activate this city?"
            : "Deactivate this city?"
        }
        subtitle={
          selectedCity?.deactivatedAt
            ? "Are you sure you want to activate this city?"
            : "Are you sure you want to deactivate this city?"
        }
        confirmLabel={selectedCity?.deactivatedAt ? "Activate" : "Deactivate"}
        isOpen={isStatusModalOpen}
        onClose={handleClose}
        onConfirm={onToggleStatusConfirm}
        variant={selectedCity?.deactivatedAt ? "default" : "destructive"}
        isLoading={isStatusLoading}
      />
    </div>
  );
}
