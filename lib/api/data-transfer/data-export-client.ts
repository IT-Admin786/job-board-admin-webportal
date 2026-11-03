import { DataExportPayload, DownloadedFile } from "@/lib/types/api";
import { handleApiError } from "@/lib/utils";
import { apiFile } from "@/lib/utils/api/requests";

export async function downloadDataExport({
  type,
  query,
}: DataExportPayload): Promise<ApiResponse<DownloadedFile>> {
  try {
    return await apiFile({
      path: `/data-exports/${type}`,
      query,
      fallbackFileName: `${type}-export.xlsx`,
    });
  } catch (e) {
    return handleApiError(e);
  }
}
