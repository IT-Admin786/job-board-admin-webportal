import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";

import { DownloadedFile } from "@/lib/types/api";
import { getApiMessage } from "@/lib/utils";

function saveFile({ blob, fileName }: DownloadedFile) {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");

  anchor.href = url;
  anchor.download = fileName;
  anchor.click();
  URL.revokeObjectURL(url);
}

export function useFileDownload<TVariables>(
  downloadFn: (variables: TVariables) => Promise<ApiResponse<DownloadedFile>>,
) {
  const { mutateAsync, isPending } = useMutation({ mutationFn: downloadFn });

  const download = async (variables: TVariables) => {
    const response = await mutateAsync(variables);

    if (!response.success || !response.data) {
      toast.error(getApiMessage(response));
      return;
    }

    saveFile(response.data);
  };

  return { download, isDownloading: isPending };
}
