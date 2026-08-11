import { ContactList } from "@/app/(home)/auth/contact/contact-list";

import { getContacts } from "@/lib/api/auth/contacts";

interface PageProps {
  searchParams: Promise<{
    search?: string;
    page?: string;
    limit?: string;
    status?: string;
  }>;
}

export default async function Page({ searchParams }: PageProps) {
  const { page, limit, search, status } = await searchParams;
  const response = await getContacts({ page, limit, search, status });

  return <ContactList response={response} />;
}
