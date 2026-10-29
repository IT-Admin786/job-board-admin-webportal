import { TagList } from "@/app/(home)/tags/tag-list";

import { getTags } from "@/lib/api/blog-management/tags";

interface PageProps {
  searchParams: Promise<BaseApiQueryParams>;
}

export default async function Page({ searchParams }: PageProps) {
  const { search, page, limit, status } = await searchParams;
  const response = await getTags({ search, page, limit, status });

  return <TagList response={response} />;
}
