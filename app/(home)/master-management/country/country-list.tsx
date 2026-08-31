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
  TableHeader,
} from "@/components/common";
import { SwitchInput } from "@/components/common/switch-input";
import { Field, FieldLabel } from "@/components/ui/field";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CountryModal } from "@/app/(home)/master-management/country/country-modal";

import {
  activateCountry,
  deactivateCountry,
  deleteCountry,
} from "@/lib/api/master-management";
import { STATUS_OPTIONS } from "@/lib/constants";
import { ApiCountry } from "@/lib/schemas";
import { StatusEnum } from "@/lib/types";
import { getApiMessage } from "@/lib/utils";
import { useQueryParams } from "@/hooks/use-search-params";
import { useTable } from "@/hooks/use-table";

function getCountryColumns(
  onEdit: (country: ApiCountry) => void,
  onDelete: (country: ApiCountry) => void,
  onToggleStatus: (country: ApiCountry) => void,
): ColumnDef<ApiCountry>[] {
  return [
    {
      accessorKey: "name",
      header: "Name",
      enableSorting: true,
    },
    {
      accessorKey: "iso2Code",
      header: "ISO2 Code",
    },
    {
      accessorKey: "iso3Code",
      header: "ISO3 Code",
    },
    {
      accessorKey: "phoneCode",
      header: "Phone Code",
    },
    {
      accessorKey: "currencyCode",
      header: "Currency Code",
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
            aria-label="Toggle country status"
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
        const isDeactivated = row.original.deactivatedAt ? true : false;
        const country = {
          ...row.original,
          deactivated: isDeactivated,
        };
        const actions: ActionOption[] = [
          {
            label: "Edit",
            icon: Pencil,
            onClick: () => onEdit(country),
            disabled: false,
          },

          {
            label: "Delete",
            icon: Trash,
            onClick: () => onDelete(country),
            variant: "destructive",
            disabled: false,
          },
        ];

        return <ActionMenu options={actions} />;
      },
    },
  ];
}

type CountryListTableProps = {
  response: ApiPaginationResponse<ApiCountry[]>;
};

export function CountryList({ response }: CountryListTableProps) {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [selectedCountry, setSelectedCountry] = useState<ApiCountry>();
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState<boolean>(false);
  const [isDeleteLoading, setIsDeleteLoading] = useState<boolean>(false);
  const [isStatusModalOpen, setIsStatusModalOpen] = useState<boolean>(false);
  const [isStatusLoading, setIsStatusLoading] = useState<boolean>(false);

  const router = useRouter();

  const { searchParams, setParams } = useQueryParams();
  const total = response.total;

  const page = searchParams.get("page");
  const limit = searchParams.get("limit");
  const errorMessage = !response.success ? getApiMessage(response) : undefined;

  const handleOnClose = () => {
    setIsOpen(false);
    setIsDeleteModalOpen(false);
    setIsStatusModalOpen(false);
    setSelectedCountry(undefined);
  };

  const onEdit = (country: ApiCountry) => {
    setSelectedCountry(country);
    setIsOpen(true);
  };

  const onDelete = (country: ApiCountry) => {
    setSelectedCountry(country);
    setIsDeleteModalOpen(true);
  };

  const onDeleteConfirm = async () => {
    setIsDeleteLoading(true);
    if (selectedCountry) {
      const response = await deleteCountry(selectedCountry);

      if (response.success) {
        toast.success(response.message);
        handleOnClose();
        router.refresh();
      } else {
        toast.error(response.message);
      }
    }
    setIsDeleteLoading(false);
  };

  const onToggleStatus = (country: ApiCountry) => {
    setSelectedCountry(country);
    setIsStatusModalOpen(true);
  };

  const onToggleStatusConfirm = async () => {
    if (!selectedCountry) {
      return;
    }

    setIsStatusLoading(true);
    const response = selectedCountry.deactivatedAt
      ? await activateCountry(selectedCountry.countryId)
      : await deactivateCountry(selectedCountry.countryId);

    if (response.success) {
      toast.success(getApiMessage(response));
      handleOnClose();
      router.refresh();
    } else {
      toast.error(getApiMessage(response));
    }
    setIsStatusLoading(false);
  };

  const columns = getCountryColumns(onEdit, onDelete, onToggleStatus);

  const table = useTable<ApiCountry>(response?.data || [], columns);

  return (
    <div className="space-y-4">
      <TableHeader
        addLabel="Create country"
        subtitle="Manage Country here"
        onAdd={() => setIsOpen(true)}
        onSearch={(query) => setParams({ search: query })}
      >
        <Field orientation="horizontal" className="w-auto">
          <FieldLabel>Status</FieldLabel>

          <Select
            defaultValue={StatusEnum.ACTIVE}
            value={searchParams.get("status") ?? undefined}
            onValueChange={(value) => setParams({ status: value })}
          >
            <SelectTrigger className="max-w-fit">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              {STATUS_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={String(option.value)}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
      </TableHeader>

      <CommonTable<ApiCountry> table={table} errorMessage={errorMessage} />

      <CountryModal
        defaultValues={selectedCountry}
        isOpen={isOpen}
        onClose={handleOnClose}
      />

      <CommonPagination total={total} page={page} limit={limit} />

      <ConfirmModal
        title="Delete this Country?"
        subtitle="Are you sure you want to delete this Country?"
        isOpen={isDeleteModalOpen}
        onClose={handleOnClose}
        onConfirm={onDeleteConfirm}
        variant="destructive"
        isLoading={isDeleteLoading}
      />

      <ConfirmModal
        title={
          selectedCountry?.deactivatedAt
            ? "Activate this country?"
            : "Deactivate this country?"
        }
        subtitle={
          selectedCountry?.deactivatedAt
            ? "Are you sure you want to activate this country?"
            : "Are you sure you want to deactivate this country?"
        }
        confirmLabel={
          selectedCountry?.deactivatedAt ? "Activate" : "Deactivate"
        }
        isOpen={isStatusModalOpen}
        onClose={handleOnClose}
        onConfirm={onToggleStatusConfirm}
        variant={selectedCountry?.deactivatedAt ? "default" : "destructive"}
        isLoading={isStatusLoading}
      />
    </div>
  );
}
