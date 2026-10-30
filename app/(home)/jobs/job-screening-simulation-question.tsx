"use client";

import { Control, Controller } from "react-hook-form";

import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { FieldError } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

import { JOB_SCREENING_YES_NO_ANSWER_OPTIONS } from "@/lib/constants/jobs-and-applications";
import {
  JobScreeningQuestion,
  JobScreeningSimulation,
} from "@/lib/schemas/jobs-and-applications";
import { JobScreeningResponseTypeEnum } from "@/lib/types/jobs-and-applications";
import { onlyPositiveInteger } from "@/lib/utils/validation/number-validation";

interface JobScreeningSimulationQuestionProps {
  index: number;
  question: JobScreeningQuestion;
  control: Control<JobScreeningSimulation>;
}

function getChoiceOptions(question: JobScreeningQuestion) {
  if (question.responseType === JobScreeningResponseTypeEnum.YES_NO) {
    return JOB_SCREENING_YES_NO_ANSWER_OPTIONS;
  }
  return (question.options ?? []).map((option) => ({
    value: option,
    label: option,
  }));
}

export function JobScreeningSimulationQuestion({
  index,
  question,
  control,
}: JobScreeningSimulationQuestionProps) {
  const questionId = `screening-simulation-question-${index}`;
  const choiceOptions = getChoiceOptions(question);

  return (
    <li className="space-y-3 rounded-lg border p-4">
      <header className="flex items-start justify-between gap-3">
        <p id={questionId} className="text-sm font-medium">
          {index + 1}. {question.question}
        </p>
        {question.isEssential && (
          <Badge variant="secondary" className="shrink-0 text-xs">
            Deal Breaker
          </Badge>
        )}
      </header>

      <Controller
        name={`answers.${index}`}
        control={control}
        render={({ field, fieldState }) => (
          <>
            {question.responseType === JobScreeningResponseTypeEnum.NUMERIC && (
              <Input
                type="number"
                value={typeof field.value === "string" ? field.value : ""}
                onChange={(e) => field.onChange(e.target.value)}
                onBlur={field.onBlur}
                onKeyDown={onlyPositiveInteger}
                placeholder="Type a number"
                autoComplete="off"
                aria-labelledby={questionId}
                aria-invalid={Boolean(fieldState.error)}
                className="max-w-48"
              />
            )}

            {(question.responseType === JobScreeningResponseTypeEnum.YES_NO ||
              question.responseType === JobScreeningResponseTypeEnum.RADIO) && (
              <RadioGroup
                value={typeof field.value === "string" ? field.value : ""}
                onValueChange={field.onChange}
                aria-labelledby={questionId}
                className="gap-3"
              >
                {choiceOptions.map((option) => {
                  const optionId = `${questionId}-${option.value}`;
                  return (
                    <div key={option.value} className="flex items-center gap-2">
                      <RadioGroupItem id={optionId} value={option.value} />
                      <Label htmlFor={optionId} className="font-normal">
                        {option.label}
                      </Label>
                    </div>
                  );
                })}
              </RadioGroup>
            )}

            {question.responseType ===
              JobScreeningResponseTypeEnum.CHECKBOX && (
              <ul aria-labelledby={questionId} className="grid gap-3">
                {choiceOptions.map((option) => {
                  const optionId = `${questionId}-${option.value}`;
                  const selected = Array.isArray(field.value)
                    ? field.value
                    : [];
                  return (
                    <li key={option.value} className="flex items-center gap-2">
                      <Checkbox
                        id={optionId}
                        checked={selected.includes(option.value)}
                        onCheckedChange={(checked) =>
                          field.onChange(
                            checked === true
                              ? [...selected, option.value]
                              : selected.filter(
                                  (value) => value !== option.value,
                                ),
                          )
                        }
                      />
                      <Label htmlFor={optionId} className="font-normal">
                        {option.label}
                      </Label>
                    </li>
                  );
                })}
              </ul>
            )}

            {fieldState.error && (
              <FieldError>{fieldState.error.message}</FieldError>
            )}
          </>
        )}
      />
    </li>
  );
}
