import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import {
  ApiJobApplicationQuestionAnswer,
  ApiJobScreeningQuestion,
} from "@/lib/schemas/jobs-and-applications";
import { JobScreeningQuestionInputTypeEnum } from "@/lib/types/jobs-and-applications";
import {
  getJobScreeningIdealAnswerLabel,
  getJobScreeningYesNoAnswerLabel,
} from "@/lib/utils/jobs-and-applications";

interface JobApplicationScreeningAnswersProps {
  screeningQuestions: ApiJobScreeningQuestion[];
  answers: ApiJobApplicationQuestionAnswer[];
}

export function JobApplicationScreeningAnswers({
  screeningQuestions,
  answers,
}: JobApplicationScreeningAnswersProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Screening Questions</CardTitle>
      </CardHeader>
      <CardContent>
        {screeningQuestions.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            This job has no screening questions.
          </p>
        ) : (
          <ol className="divide-y">
            {screeningQuestions.map((screeningQuestion, index) => (
              <ScreeningAnswerItem
                key={screeningQuestion.jobScreeningQuestionId}
                index={index}
                screeningQuestion={screeningQuestion}
                answers={answers.filter(
                  (answer) =>
                    answer.jobScreeningQuestionId ===
                    screeningQuestion.jobScreeningQuestionId,
                )}
              />
            ))}
          </ol>
        )}
      </CardContent>
    </Card>
  );
}

interface ScreeningAnswerItemProps {
  index: number;
  screeningQuestion: ApiJobScreeningQuestion;
  answers: ApiJobApplicationQuestionAnswer[];
}

function ScreeningAnswerItem({
  index,
  screeningQuestion,
  answers,
}: ScreeningAnswerItemProps) {
  const isAnswered = answers.length > 0;
  const isIdeal = isAnswered && answers.every((answer) => answer.isIdeal);
  const isBooleanQuestion =
    screeningQuestion.questionInputType ===
    JobScreeningQuestionInputTypeEnum.BOOLEAN;

  const getAnswerLabel = ({
    answerLabel,
    answerValue,
  }: ApiJobApplicationQuestionAnswer) =>
    isBooleanQuestion
      ? (getJobScreeningYesNoAnswerLabel(answerValue) ?? answerLabel)
      : answerLabel;

  return (
    <li className="space-y-2 py-4 first:pt-0 last:pb-0">
      <header className="flex flex-wrap items-start justify-between gap-2">
        <h3 className="font-medium">
          {index + 1}. {screeningQuestion.question}
        </h3>
        <div className="flex flex-wrap gap-2">
          {screeningQuestion.dealBreaker && (
            <Badge variant="outline">Deal Breaker</Badge>
          )}
          {isAnswered && (
            <Badge variant={isIdeal ? "success" : "destructive"}>
              {isIdeal ? "Ideal" : "Not Ideal"}
            </Badge>
          )}
        </div>
      </header>
      <dl className="grid grid-cols-1 gap-2 text-sm md:grid-cols-2">
        <div>
          <dt className="text-muted-foreground">Applicant Answer</dt>
          <dd className="font-medium">
            {isAnswered
              ? answers.map(getAnswerLabel).join(", ")
              : "Not answered"}
          </dd>
        </div>
        <div>
          <dt className="text-muted-foreground">Ideal Answer</dt>
          <dd className="font-medium">
            {getJobScreeningIdealAnswerLabel(screeningQuestion)}
          </dd>
        </div>
      </dl>
    </li>
  );
}
