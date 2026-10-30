import { getJobScreeningQuestionsData } from "@/app/(home)/jobs/get-job-screening-questions-data";
import { JobPostForm } from "@/app/(home)/jobs/job-post-form";

export default async function JobsCreatePage() {
  const screeningQuestionsData = await getJobScreeningQuestionsData();

  return <JobPostForm screeningQuestionsData={screeningQuestionsData} />;
}
