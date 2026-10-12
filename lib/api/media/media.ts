"use server";

import { DUMMY_IMAGES } from "@/lib/constants/media";
import { ApiImage } from "@/lib/schemas/media";

const DEFAULT_PAGE_LIMIT = 24;

export async function getImages({
  page = "1",
  limit = String(DEFAULT_PAGE_LIMIT),
  search = "",
}: BaseApiQueryParams): Promise<ApiPaginationResponse<ApiImage[]>> {
  const matchingImages = DUMMY_IMAGES.filter((image) =>
    image.name.toLowerCase().includes(search.toLowerCase()),
  );
  const pageSize = Number(limit);
  const start = (Number(page) - 1) * pageSize;

  return {
    success: true,
    message: "Images fetched successfully",
    data: matchingImages.slice(start, start + pageSize),
    total: matchingImages.length,
  };
}
