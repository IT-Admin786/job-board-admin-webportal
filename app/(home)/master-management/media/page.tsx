import { MediaList } from "@/app/(home)/master-management/media/media-list";

import { getMedia } from "@/lib/api/master-management/media";
import { mediaTypeSchema } from "@/lib/schemas/master-management/media";

interface PageProps {
  searchParams: Promise<BaseApiQueryParams & { mediaType?: string }>;
}

export default async function Page({ searchParams }: PageProps) {
  const { search, page, limit, mediaType } = await searchParams;
  const response = await getMedia({
    search,
    page,
    limit,
    mediaType: mediaTypeSchema.safeParse(mediaType).data,
  });

  return <MediaList response={response} />;
}
