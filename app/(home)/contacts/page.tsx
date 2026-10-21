import { ContactList } from "@/app/(home)/contacts/contact-list";

import { getContacts } from "@/lib/api/auth/contacts";

interface PageProps {
  searchParams: Promise<BaseApiQueryParams>;
}

export default async function Page({ searchParams }: PageProps) {
  const { page, limit, search, status } = await searchParams;
  const response = await getContacts({ page, limit, search, status });

  return <ContactList response={response} />;
}
