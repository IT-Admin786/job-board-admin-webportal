"use client";

import { Plus } from "lucide-react";
import { useRef } from "react";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { JobScreeningOptionRow } from "@/app/(home)/jobs/job-screening-option-row";

import {
  JOB_SCREENING_MAX_OPTIONS,
  JOB_SCREENING_MIN_OPTIONS,
} from "@/lib/constants/jobs-and-applications";
import {
  JobScreeningQuestionFormIdealAnswer,
  JobScreeningQuestionFormOption,
} from "@/lib/schemas/jobs-and-applications";
import { toSnakeCase } from "@/lib/utils/common";

interface JobScreeningOptionsFieldProps {
  options: JobScreeningQuestionFormOption[];
  idealAnswers: JobScreeningQuestionFormIdealAnswer[];
  onOptionsChange: (options: JobScreeningQuestionFormOption[]) => void;
  onIdealAnswersChange: (
    idealAnswers: JobScreeningQuestionFormIdealAnswer[],
  ) => void;
  error?: string;
  optionErrors?: (string | undefined)[];
  isReadOnly?: boolean;
  className?: string;
}

export function JobScreeningOptionsField({
  options,
  idealAnswers,
  onOptionsChange,
  onIdealAnswersChange,
  error,
  optionErrors,
  isReadOnly,
  className,
}: JobScreeningOptionsFieldProps) {
  const optionListRef = useRef<HTMLOListElement>(null);
  const canRemoveOption = options.length > JOB_SCREENING_MIN_OPTIONS;
  const canAddOption = options.length < JOB_SCREENING_MAX_OPTIONS;

  const isIdealAnswer = (value: string) =>
    idealAnswers.some(({ idealAnswer }) => idealAnswer === value);

  const updateOption = (index: number, label: string) => {
    const previousValue = options[index].value;
    const value = toSnakeCase(label);
    onOptionsChange(
      options.map((option, optionIndex) =>
        optionIndex === index ? { value, label } : option,
      ),
    );
    if (isIdealAnswer(previousValue)) {
      onIdealAnswersChange(
        value
          ? idealAnswers.map((answer) =>
              answer.idealAnswer === previousValue
                ? { idealAnswer: value }
                : answer,
            )
          : idealAnswers.filter(
              ({ idealAnswer }) => idealAnswer !== previousValue,
            ),
      );
    }
  };

  const removeOption = (index: number) => {
    onOptionsChange(options.filter((_, optionIndex) => optionIndex !== index));
  };

  const addOption = () => {
    onOptionsChange([...options, { value: "", label: "" }]);
    requestAnimationFrame(() => {
      const optionList = optionListRef.current;
      optionList?.scrollTo({
        top: optionList.scrollHeight,
        behavior: "smooth",
      });
    });
  };

  const toggleIdealAnswer = (value: string, isChecked: boolean) => {
    onIdealAnswersChange(
      isChecked
        ? [...idealAnswers, { idealAnswer: value }]
        : idealAnswers.filter(({ idealAnswer }) => idealAnswer !== value),
    );
  };

  return (
    <Field className={className}>
      <FieldLabel required>Options</FieldLabel>
      <FieldDescription>
        Check every option that counts as an ideal answer.
      </FieldDescription>

      <ol
        ref={optionListRef}
        className="scrollbar-thin grid max-h-32 gap-3 overflow-auto p-1 pr-2"
      >
        {options.map((option, index) => (
          <JobScreeningOptionRow
            key={index}
            index={index}
            option={option.label}
            isChecked={isIdealAnswer(option.value)}
            canRemove={canRemoveOption && !isIdealAnswer(option.value)}
            isReadOnly={isReadOnly}
            error={optionErrors?.[index]}
            onOptionChange={(value) => updateOption(index, value)}
            onCheckedChange={(isChecked) =>
              toggleIdealAnswer(option.value, isChecked)
            }
            onRemove={() => removeOption(index)}
          />
        ))}
      </ol>

      {!isReadOnly && (
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="w-fit gap-1 rounded-full"
          onClick={addOption}
          disabled={!canAddOption}
        >
          <Plus size={14} />
          Add Option
        </Button>
      )}

      {error && <FieldError>{error}</FieldError>}
    </Field>
  );
}
