import { getLanguages } from "@/lib/api/master-management/languages/languages";
import { LanguageListHeader } from "./language-list-header";
import { LanguageListTable } from "./language-list-table";

interface PageProps {
  searchParams: Promise<{
    search: string;
  }>;
}
const page = async ({ searchParams }: PageProps) => {
  const { search } = await searchParams;
  const response = await getLanguages({ search });
  return (
    <div className="p-4 border-t text-foreground bg-background">
      <LanguageListHeader />
      <LanguageListTable languagesData={response.data || []} />
    </div>
  );
};

export default page;
