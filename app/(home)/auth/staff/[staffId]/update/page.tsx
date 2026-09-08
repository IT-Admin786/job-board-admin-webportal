import { notFound } from "next/navigation";

import { StaffForm } from "@/app/(home)/auth/staff/staff-form";

import { getStaff } from "@/lib/api/auth/staffs";

interface PageProps {
  params: Promise<{
    staffId: string;
  }>;
}

export default async function Page({ params }: PageProps) {
  const { staffId } = await params;
  const response = await getStaff(staffId);

  if (!response.success || !response.data) {
    notFound();
  }

  return <StaffForm defaultValues={response.data} />;
}
