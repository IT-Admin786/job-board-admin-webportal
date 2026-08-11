import { notFound } from "next/navigation";

import { ContactForm } from "@/app/(home)/auth/contact/contact-form";

import { getContact } from "@/lib/api/auth/contacts";

interface PageProps {
  params: Promise<{
    contactId: string;
  }>;
}

export default async function Page({ params }: PageProps) {
  const { contactId } = await params;
  const response = await getContact(contactId);

  if (!response.success || !response.data) {
    notFound();
  }

  return <ContactForm defaultValues={response.data} />;
}
