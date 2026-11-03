"use client";

import { ColumnDef } from "@tanstack/react-table";
import { Eye, Mail, Pencil, Phone, Trash } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

import {
  ActionMenu,
  CommonPagination,
  CommonTable,
  ConfirmModal,
  DataTransferActions,
  RolesFilter,
  StatusFilter,
  TableHeader,
} from "@/components/common";
import {
  TablePopover,
  TablePopoverList,
  TablePopoverListItem,
} from "@/components/common/table-popover";
import { Badge } from "@/components/ui/badge";

import { deleteContact } from "@/lib/api/auth/contacts";
import { DataTransferType, PATHS } from "@/lib/constants";
import { CONTACT_EXPORT_FILTER_KEYS } from "@/lib/constants/contact";
import { ApiContact } from "@/lib/schemas/auth/contact";
import { ApiEmails } from "@/lib/schemas/auth/emails";
import { ApiMobiles } from "@/lib/schemas/auth/mobile-numbers";
import { ActionOption } from "@/lib/types";
import { getApiMessage } from "@/lib/utils";
import {
  getContactDetailLink,
  getContactUpdateLink,
} from "@/lib/utils/auth/contact";
import { useQueryParams } from "@/hooks/use-search-params";
import { useTable } from "@/hooks/use-table";

interface UsersListProps {
  response: ApiPaginationResponse<ApiContact[]>;
}

export function ContactList({ response }: UsersListProps) {
  const router = useRouter();
  const { searchParams, setParams } = useQueryParams();
  const total = response.total;
  const page = searchParams.get("page");
  const limit = searchParams.get("limit");

  const [selectedContact, setSelectedContact] = useState<ApiContact>();
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState<boolean>(false);
  const [isDeleteLoading, setIsDeleteLoading] = useState<boolean>(false);

  const exportQuery = getContactExportQuery(searchParams);

  const errorMessage = !response.success ? getApiMessage(response) : undefined;

  const onView = (contact: ApiContact) => {
    router.push(getContactDetailLink(contact.contactId));
  };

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

  const columns = getContactColumns(onView, onEdit, onDelete);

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
        onAdd={() => router.push(PATHS.CONTACT.CONTACT_CREATE)}
        actions={
          <DataTransferActions
            type={DataTransferType.CONTACTS}
            exportQuery={exportQuery}
            onImported={router.refresh}
          />
        }
        onSearch={(query) => setParams({ search: query })}
      >
        <div className="flex gap-5">
          <StatusFilter />
          <RolesFilter />
        </div>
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

function getContactExportQuery(searchParams: URLSearchParams) {
  const query: Record<string, string> = {};

  for (const key of CONTACT_EXPORT_FILTER_KEYS) {
    const value = searchParams.get(key);

    if (value) query[key] = value;
  }

  return query;
}

function getContactColumns(
  onView: (contact: ApiContact) => void,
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
      id: "email",
      header: "Email",
      cell: ({ row }) => {
        const { emails } = row.original;

        return <ShowEmails emails={emails} />;
      },
    },
    {
      id: "mobile",
      header: "Mobile",
      cell: ({ row }) => {
        const { mobiles } = row.original;

        return <ShowMobiles mobiles={mobiles} />;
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
            label: "View",
            icon: Eye,
            onClick: () => onView(contact),
            disabled: false,
          },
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

export function ShowEmails({ emails }: { emails: ApiEmails[] }) {
  if (!emails?.length) {
    return "-";
  }

  const firstEmail = emails[0];

  if (emails.length === 1) {
    return <ShowEmail email={firstEmail} />;
  }

  return (
    <TablePopover trigger={<ShowEmail email={firstEmail} />}>
      <TablePopoverList>
        {emails.map((email, index) => (
          <TablePopoverListItem Icon={Mail} key={`${index}-${email.emailId}`}>
            {email.email}
          </TablePopoverListItem>
        ))}
      </TablePopoverList>
    </TablePopover>
  );
}

export function ShowEmail({ email }: { email: ApiEmails }) {
  return (
    <span className="flex gap-2 items-center">
      <Mail className="size-4" />
      {email.email}
    </span>
  );
}

export function ShowMobiles({ mobiles }: { mobiles: ApiMobiles[] }) {
  if (!mobiles?.length) {
    return "-";
  }

  const firstMobile = mobiles[0];

  if (mobiles.length === 1) {
    return <ShowMobile mobile={firstMobile} />;
  }

  return (
    <TablePopover trigger={<ShowMobile mobile={firstMobile} />}>
      <TablePopoverList>
        {mobiles.map((mobile, index) => (
          <TablePopoverListItem
            Icon={Phone}
            key={`${index}-${mobile.mobileId}`}
          >
            {mobile.mobile}
          </TablePopoverListItem>
        ))}
      </TablePopoverList>
    </TablePopover>
  );
}

export function ShowMobile({ mobile }: { mobile: ApiMobiles }) {
  return (
    <span className="flex gap-2 items-center">
      <Phone className="size-4" />
      {mobile.mobile}
    </span>
  );
}
