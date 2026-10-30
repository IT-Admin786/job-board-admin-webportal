import { BlogCommentList } from "@/app/(home)/blogs/[blogId]/comments/blog-comment-list";

import { getBlogComments } from "@/lib/api/blog-management/blog-comments";
import { StatusEnum } from "@/lib/types/common";

interface PageProps {
  params: Promise<{
    blogId: string;
  }>;
  searchParams: Promise<BaseApiQueryParams>;
}

export default async function Page({ params, searchParams }: PageProps) {
  const { blogId } = await params;
  const { page, limit, search, status } = await searchParams;
  const response = await getBlogComments(blogId, {
    page,
    limit,
    search,
    status: status === StatusEnum.ALL ? undefined : status,
  });

  return <BlogCommentList response={response} />;
}
