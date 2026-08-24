import { LanguageList } from "@/app/(home)/master-management/language/language-list";

import { getLanguages } from "@/lib/api/master-management/languages/languages";

interface PageProps {
  searchParams: Promise<{
    search?: string;
    page?: string;
    limit?: string;
  }>;
}

export default async function Page({ searchParams }: PageProps) {
  const { search, page, limit } = await searchParams;
  const response = await getLanguages({ search, page, limit });

  return <LanguageList response={response} />;
}
