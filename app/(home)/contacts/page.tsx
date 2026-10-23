import { ContactList } from "@/app/(home)/contacts/contact-list";

import { getContacts } from "@/lib/api/auth/contacts";

interface PageProps {
  searchParams: Promise<
    BaseApiQueryParams & {
      roleId?: string;
    }
  >;
}

export default async function Page({ searchParams }: PageProps) {
  const { page, limit, search, status, roleId } = await searchParams;
  const response = await getContacts({ page, limit, search, status, roleId });

  return <ContactList response={response} />;
}
