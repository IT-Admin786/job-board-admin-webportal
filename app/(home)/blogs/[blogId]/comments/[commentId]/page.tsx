import { notFound } from "next/navigation";

import { BlogCommentDetail } from "@/app/(home)/blogs/[blogId]/comments/[commentId]/blog-comment-detail";

import { getBlogCommentById } from "@/lib/api/blog-management/blog-comments";

interface PageProps {
  params: Promise<{
    blogId: string;
    commentId: string;
  }>;
}

export default async function Page({ params }: PageProps) {
  const { blogId, commentId } = await params;
  const response = await getBlogCommentById(blogId, commentId);

  if (!response.success || !response.data) {
    notFound();
  }

  return <BlogCommentDetail blogComment={response.data} />;
}
