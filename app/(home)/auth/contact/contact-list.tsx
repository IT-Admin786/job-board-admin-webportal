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
import { Badge } from "@/components/ui/badge";
import { Field, FieldLabel } from "@/components/ui/field";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { deleteContact } from "@/lib/api/auth/contacts";
import { PATHS, STATUS_OPTIONS } from "@/lib/constants";
import { ApiContact } from "@/lib/schemas/auth/contact";
import { ActionOption, StatusEnum } from "@/lib/types";
import { getApiMessage } from "@/lib/utils";
import { getContactUpdateLink } from "@/lib/utils/auth/contact";
import { useQueryParams } from "@/hooks/use-search-params";
import { useTable } from "@/hooks/use-table";

interface ContactListProps {
  response: ApiPaginationResponse<ApiContact[]>;
}

export function ContactList({ response }: ContactListProps) {
  const [selectedContact, setSelectedContact] = useState<ApiContact>();
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState<boolean>(false);
  const [isDeleteLoading, setIsDeleteLoading] = useState<boolean>(false);
  const router = useRouter();
  const { searchParams, setParams } = useQueryParams();
  const total = response.total;

  const page = searchParams.get("page");
  const limit = searchParams.get("limit");

  const errorMessage = !response.success ? getApiMessage(response) : undefined;

  const onEdit = (contact: ApiContact) => {
    router.push(getContactUpdateLink(contact.contactId));
  };

  const onDelete = (contact: ApiContact) => {
    setSelectedContact(contact);
    setIsDeleteModalOpen(true);
  };

  const onDeleteConfirm = async () => {
    setIsDeleteLoading(true);
    if (selectedContact) {
      const response = await deleteContact(selectedContact);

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

  const columns = getContactColumns(onEdit, onDelete);

  const table = useTable<ApiContact>(response?.data || [], columns);

  const handleOnClose = () => {
    setIsDeleteModalOpen(false);
    setSelectedContact(undefined);
  };

  return (
    <div className="space-y-4">
      <TableHeader
        subtitle="Manage contacts here"
        addLabel="Create Contact"
        onAdd={() => router.push(PATHS.AUTH.CONTACT_CREATE)}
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
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
      </TableHeader>
      <CommonTable<ApiContact> table={table} errorMessage={errorMessage} />

      <CommonPagination total={total} page={page} limit={limit} />

      <ConfirmModal
        title="Delete this Contact?"
        subtitle="Are you sure you want to delete this Contact?"
        isOpen={isDeleteModalOpen}
        onClose={handleOnClose}
        onConfirm={onDeleteConfirm}
        variant="destructive"
        isLoading={isDeleteLoading}
      />
    </div>
  );
}

function getContactColumns(
  onEdit: (contact: ApiContact) => void,
  onDelete: (contact: ApiContact) => void,
): ColumnDef<ApiContact>[] {
  return [
    {
      id: "name",
      header: "Name",
      cell: ({ row }) => `${row.original.firstName} ${row.original.lastName}`,
    },
    {
      accessorKey: "email",
      header: "Email",
    },
    {
      id: "mobile",
      header: "Mobile",
      cell: ({ row }) => {
        const { mobileCountryCode, mobile } = row.original;

        return `+${mobileCountryCode} ${mobile}`;
      },
    },
    {
      id: "role",
      header: "Role",
      cell: ({ row }) => row.original.role?.name ?? "—",
    },
    {
      accessorKey: "deactivatedAt",
      header: "Status",
      enableSorting: false,
      cell: ({ cell }) => {
        const isDeactivated = cell.getValue() ? true : false;

        return (
          <Badge variant={isDeactivated ? "destructive" : "success"}>
            {isDeactivated ? "Inactive" : "Active"}
          </Badge>
        );
      },
    },
    {
      id: "actions",
      cell: ({ row }) => {
        const contact = row.original;
        const actions: ActionOption[] = [
          {
            label: "Edit",
            icon: Pencil,
            onClick: () => onEdit(contact),
            disabled: false,
          },
          {
            label: "Delete",
            icon: Trash,
            onClick: () => onDelete(contact),
            variant: "destructive",
            disabled: false,
          },
        ];

        return <ActionMenu options={actions} />;
      },
    },
  ];
}
