import { notFound } from "next/navigation";

import { SchoolForm } from "@/app/(home)/district-and-school/schools/school-form";

import { getSchoolById } from "@/lib/api/district-and-school/school";

interface PageProps {
  params: Promise<{
    schoolId: string;
  }>;
}

export default async function Page({ params }: PageProps) {
  const { schoolId } = await params;
  const response = await getSchoolById(schoolId);

  if (!response.success || !response.data) {
    notFound();
  }

  return <SchoolForm defaultValues={response.data} />;
}
