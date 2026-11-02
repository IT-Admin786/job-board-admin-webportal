import { getCertificationAreas } from "@/lib/api/master-management/certification-areas";
import { ApiCertificationArea } from "@/lib/schemas/master-management/certification-area";
import { SelectOption } from "@/lib/types";
import { useApiSelect } from "./use-api-select";

interface UseCertificationAreasProps {
  defaultCertificationArea?: ApiCertificationArea;
  defaultOption?: SelectOption;
}

export function useCertificationAreas({
  defaultCertificationArea,
  defaultOption,
}: UseCertificationAreasProps = {}) {
  return useApiSelect<ApiCertificationArea>({
    queryKey: ["certification-areas-for-select"],
    fetchFunction: getCertificationAreas,
    objectToSelectOption: (obj) => ({
      label: obj.name,
      value: obj.certificationAreaId,
    }),
    defaultItem: defaultCertificationArea,
    defaultOption,
  });
}
