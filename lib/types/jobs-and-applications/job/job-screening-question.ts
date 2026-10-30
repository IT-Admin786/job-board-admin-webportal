import type { ApiJobScreeningIdealAnswer } from "@/lib/schemas/jobs-and-applications/job-screening-ideal-answer";
import type { ApiJobScreeningQuestion } from "@/lib/schemas/jobs-and-applications/job-screening-question";
import type { ApiJobScreeningQuestionOption } from "@/lib/schemas/jobs-and-applications/job-screening-question-option";
import type { ApiJobScreeningQuestionType } from "@/lib/schemas/jobs-and-applications/job-screening-question-type";
import type { ApiJobScreeningQuestionTypeOption } from "@/lib/schemas/jobs-and-applications/job-screening-question-type-option";
import type { JobScreeningQuestion } from "@/lib/schemas/jobs-and-applications/jobs";

export interface JobScreeningQuestionRecord {
  question: ApiJobScreeningQuestion;
  options: ApiJobScreeningQuestionOption[];
  idealAnswers: ApiJobScreeningIdealAnswer[];
}

export interface JobScreeningQuestionsData {
  types: ApiJobScreeningQuestionType[];
  typeOptions: ApiJobScreeningQuestionTypeOption[];
  questions: JobScreeningQuestion[];
  error?: string;
}
