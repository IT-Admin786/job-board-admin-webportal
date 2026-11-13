import { notFound } from "next/navigation";

import { EmailTemplateForm } from "@/app/(home)/template-management/email-template/email-template-form";

import { getEmailTemplateById } from "@/lib/api/template-management/email-templates";

interface PageProps {
  params: Promise<{
    emailTemplateId: string;
  }>;
}

export default async function Page({ params }: PageProps) {
  const { emailTemplateId } = await params;
  const response = await getEmailTemplateById(emailTemplateId);

  if (!response.success || !response.data) {
    notFound();
  }

  return <EmailTemplateForm defaultValues={response.data} />;
}
