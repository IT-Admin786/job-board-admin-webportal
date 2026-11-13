import { EmailTemplateList } from "@/app/(home)/template-management/email-template/email-template-list";

import { getEmailTemplates } from "@/lib/api/template-management/email-templates";

interface PageProps {
  searchParams: Promise<
    BaseApiQueryParams & {
      status?: string;
    }
  >;
}

export default async function Page({ searchParams }: PageProps) {
  const { search, page, limit, status } = await searchParams;
  const response = await getEmailTemplates({ search, page, limit, status });

  return <EmailTemplateList response={response} />;
}
