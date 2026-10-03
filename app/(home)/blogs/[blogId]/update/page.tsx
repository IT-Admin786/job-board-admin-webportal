import { notFound } from "next/navigation";

import { BlogForm } from "@/app/(home)/blogs/blog-form";
import { DUMMY_BLOGS } from "@/app/(home)/blogs/dummy-blogs";

interface PageProps {
  params: Promise<{
    blogId: string;
  }>;
}

export default async function Page({ params }: PageProps) {
  const { blogId } = await params;
  const blog = DUMMY_BLOGS.find((dummyBlog) => dummyBlog.blogId === blogId);

  if (!blog) {
    notFound();
  }

  return <BlogForm defaultValues={blog} />;
}
