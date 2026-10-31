import { getLanguages } from "@/lib/api/master-management/languages";
import { Language } from "@/lib/schemas/master-management/language";
import { SelectOption } from "@/lib/types";
import { useApiSelect } from "./use-api-select";

interface UseLanguagesProps {
  defaultLanguage?: Language;
  defaultOption?: SelectOption;
}

export function useLanguages({
  defaultLanguage,
  defaultOption,
}: UseLanguagesProps = {}) {
  return useApiSelect<Language>({
    queryKey: ["languages-for-select"],
    fetchFunction: getLanguages,
    objectToSelectOption: (obj) => ({ label: obj.name, value: obj.languageId }),
    defaultItem: defaultLanguage,
    defaultOption,
  });
}
