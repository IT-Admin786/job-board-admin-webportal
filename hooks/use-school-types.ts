import { getSchoolTypes } from "@/lib/api/master-management/school-types";
import { ApiSchoolType } from "@/lib/schemas/master-management/school-type";
import { SelectOption } from "@/lib/types";
import { useApiSelect } from "./use-api-select";

interface UseSchoolTypesProps {
  defaultSchoolType?: ApiSchoolType;
  defaultOption?: SelectOption;
}

export function useSchoolTypes({
  defaultSchoolType,
  defaultOption,
}: UseSchoolTypesProps = {}) {
  return useApiSelect<ApiSchoolType>({
    queryKey: ["school-types-for-select"],
    fetchFunction: getSchoolTypes,
    objectToSelectOption: (obj) => ({
      label: obj.name,
      value: obj.schoolTypeId,
    }),
    defaultItem: defaultSchoolType,
    defaultOption,
  });
}
