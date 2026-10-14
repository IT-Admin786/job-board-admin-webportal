import { BlogList } from "@/app/(home)/blogs/blog-list";

import { getBlogs } from "@/lib/api/blog-management/blogs";
import { BlogStatus } from "@/lib/types/blog-management";

interface PageProps {
  searchParams: Promise<BaseApiQueryParams>;
}

export default async function Blogs({ searchParams }: PageProps) {
  const { page, limit, search, status } = await searchParams;
  const response = await getBlogs({
    page,
    limit,
    search,
    status: status === BlogStatus.ALL ? undefined : status,
  });

  return <BlogList response={response} />;
}
