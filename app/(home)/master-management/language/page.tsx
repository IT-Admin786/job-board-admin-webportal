import { getLanguages } from "@/lib/api/master-management/languages/languages";
import { LanguageList } from "./language-list";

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
      <LanguageList languagesData={response.data || []} />
    </div>
  );
};

export default page;
