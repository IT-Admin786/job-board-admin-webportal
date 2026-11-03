import { useMutation, useQuery } from "@tanstack/react-query";
import { useState } from "react";

import { getDataImport, uploadDataImport } from "@/lib/api/data-transfer";
import {
  DATA_IMPORT_ACTIVE_STATUSES,
  DATA_IMPORT_POLL_INTERVAL,
  DataTransferStatus,
  DataTransferType,
} from "@/lib/constants/data-transfer";
import { getApiMessage } from "@/lib/utils";

export function isDataImportActive(status?: DataTransferStatus) {
  return status !== undefined && DATA_IMPORT_ACTIVE_STATUSES.includes(status);
}

export function useDataImport(type: DataTransferType) {
  const [dataImportId, setDataImportId] = useState<string>();

  const uploadMutation = useMutation({ mutationFn: uploadDataImport });

  const { data: pollResponse } = useQuery({
    queryKey: ["data-import", dataImportId],
    queryFn: () => getDataImport(dataImportId ?? ""),
    enabled: Boolean(dataImportId),
    refetchInterval: ({ state }) =>
      !state.data?.success || isDataImportActive(state.data.data?.status)
        ? DATA_IMPORT_POLL_INTERVAL
        : false,
  });

  const upload = async (file: File) => {
    const response = await uploadMutation.mutateAsync({ type, file });

    if (response.success && response.data) {
      setDataImportId(response.data.dataImportId);
    }

    return response;
  };

  const reset = () => {
    setDataImportId(undefined);
    uploadMutation.reset();
  };

  const dataImport = dataImportId
    ? (pollResponse?.data ?? uploadMutation.data?.data)
    : undefined;

  const pollError =
    pollResponse && !pollResponse.success
      ? getApiMessage(pollResponse)
      : undefined;

  return {
    upload,
    reset,
    dataImport,
    pollError,
    isUploading: uploadMutation.isPending,
  };
}
