import { DUMMY_BLOGS } from "@/app/(home)/blogs/dummy-blogs";

import { BlogList } from "./blog-list";

export default function Blogs() {
  return (
    <div>
      <BlogList
        response={{
          data: DUMMY_BLOGS,
          total: DUMMY_BLOGS.length,
          success: true,
          message: "",
        }}
      />
    </div>
  );
}
