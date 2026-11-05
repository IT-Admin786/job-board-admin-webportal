import {
  DATA_IMPORT_RESULT_FILE_CONFIG,
  DataTransferType,
} from "@/lib/constants/data-transfer";
import { dataImportApiSchema } from "@/lib/schemas/data-transfer";
import {
  ApiDataImport,
  DataImportResultFilePayload,
  DataImportUploadPayload,
  DownloadedFile,
  RequestMethod,
} from "@/lib/types/api";
import { handleApiError, toFormData } from "@/lib/utils";
import { api, apiFile } from "@/lib/utils/api/requests";

export async function uploadDataImport({
  type,
  file,
}: DataImportUploadPayload): Promise<ApiResponse<ApiDataImport>> {
  try {
    const response = await api({
      path: `/data-imports/${type}`,
      method: RequestMethod.POST,
      body: toFormData({ file }),
    });

    return {
      ...response,
      data: response?.data
        ? dataImportApiSchema.parse(response.data)
        : undefined,
    };
  } catch (e) {
    return handleApiError(e);
  }
}

export async function getDataImport(
  dataImportId: string,
): Promise<ApiResponse<ApiDataImport>> {
  try {
    const response = await api({ path: `/data-imports/${dataImportId}` });

    return {
      ...response,
      data: response?.data
        ? dataImportApiSchema.parse(response.data)
        : undefined,
    };
  } catch (e) {
    return handleApiError(e);
  }
}

export async function downloadDataImportTemplate(
  type: DataTransferType,
): Promise<ApiResponse<DownloadedFile>> {
  try {
    return await apiFile({
      path: `/data-imports/${type}/template`,
      fallbackFileName: `${type}-import-template.xlsx`,
    });
  } catch (e) {
    return handleApiError(e);
  }
}

export async function downloadDataImportResultFile({
  url,
  file,
}: DataImportResultFilePayload): Promise<ApiResponse<DownloadedFile>> {
  try {
    const response = await fetch(url);

    if (!response.ok) {
      return {
        success: false,
        message: "The file could not be downloaded. Try again later.",
      };
    }

    return {
      success: true,
      message: "File downloaded successfully",
      data: {
        blob: await response.blob(),
        fileName: DATA_IMPORT_RESULT_FILE_CONFIG[file].fileName,
      },
    };
  } catch (e) {
    return handleApiError(e);
  }
}
