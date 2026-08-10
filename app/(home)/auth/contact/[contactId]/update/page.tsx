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
    return <div className="text-muted-foreground">Contact not found.</div>;
  }

  return <ContactForm defaultValues={response.data} />;
}
