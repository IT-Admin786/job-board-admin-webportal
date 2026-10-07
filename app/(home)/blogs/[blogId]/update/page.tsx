import { notFound } from "next/navigation";

import { BlogForm } from "@/app/(home)/blogs/blog-form";

import { getBlogById } from "@/lib/api/blog-management/blogs";

interface PageProps {
  params: Promise<{
    blogId: string;
  }>;
}

export default async function Page({ params }: PageProps) {
  const { blogId } = await params;
  const response = await getBlogById(blogId);

  if (!response.success || !response.data) {
    notFound();
  }

  return <BlogForm defaultValues={response.data} />;
}
