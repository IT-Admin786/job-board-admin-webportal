import { notFound } from "next/navigation";

import { ContactDetail } from "@/app/(home)/contacts/[contactId]/contact-detail";

import {
  getContact,
  getContactAddresses,
  getContactCertifications,
  getContactEducations,
  getContactEmploymentHistories,
  getContactLanguages,
  getContactReferences,
} from "@/lib/api/auth/contacts";

interface PageProps {
  params: Promise<{ contactId: string }>;
}

export default async function Page({ params }: PageProps) {
  const { contactId } = await params;
  const [
    response,
    educationsResponse,
    certificationsResponse,
    employmentHistoriesResponse,
    referencesResponse,
    addressesResponse,
    languagesResponse,
  ] = await Promise.all([
    getContact(contactId),
    getContactEducations(contactId),
    getContactCertifications(contactId),
    getContactEmploymentHistories(contactId),
    getContactReferences(contactId),
    getContactAddresses(contactId),
    getContactLanguages(contactId),
  ]);

  if (!response.success || !response.data) {
    notFound();
  }

  return (
    <ContactDetail
      contact={response.data}
      educations={educationsResponse.data ?? []}
      certifications={certificationsResponse.data ?? []}
      employmentHistories={employmentHistoriesResponse.data ?? []}
      references={referencesResponse.data ?? []}
      addresses={addressesResponse.data ?? []}
      languages={languagesResponse.data ?? []}
    />
  );
}
