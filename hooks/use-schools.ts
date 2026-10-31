import { getSchoolsClient } from "@/lib/api/district-and-school";
import { ApiSchool } from "@/lib/schemas/district-and-school";
import { SelectOption } from "@/lib/types";
import { useApiSelect } from "./use-api-select";

interface UseSchoolProps {
  defaultSchool?: ApiSchool;
  defaultOption?: SelectOption;
}

export function useSchools({
  defaultSchool,
  defaultOption,
}: UseSchoolProps = {}) {
  return useApiSelect<ApiSchool>({
    queryKey: ["schools-for-select"],
    fetchFunction: getSchoolsClient,
    objectToSelectOption: (obj) => ({ label: obj.name, value: obj.schoolId }),
    defaultItem: defaultSchool,
    defaultOption,
  });
}
