import { getCountries } from "@/lib/api/master-management/countries";
import { CountryList } from "./country-list";

export default async function Page() {
  const response = await getCountries();

  return <CountryList countriesData={response.data || []} />;
}
