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

interface JobScreeningOptionsFieldProps {
  options: string[];
  idealAnswers: string[];
  onOptionsChange: (options: string[]) => void;
  onIdealAnswersChange: (idealAnswers: string[]) => void;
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

  const updateOption = (index: number, value: string) => {
    const previousValue = options[index];
    onOptionsChange(
      options.map((option, optionIndex) =>
        optionIndex === index ? value : option,
      ),
    );
    if (idealAnswers.includes(previousValue)) {
      onIdealAnswersChange(
        value.trim()
          ? idealAnswers.map((answer) =>
              answer === previousValue ? value : answer,
            )
          : idealAnswers.filter((answer) => answer !== previousValue),
      );
    }
  };

  const removeOption = (index: number) => {
    onOptionsChange(options.filter((_, optionIndex) => optionIndex !== index));
  };

  const addOption = () => {
    onOptionsChange([...options, ""]);
    requestAnimationFrame(() => {
      const optionList = optionListRef.current;
      optionList?.scrollTo({
        top: optionList.scrollHeight,
        behavior: "smooth",
      });
    });
  };

  const toggleIdealAnswer = (option: string, isChecked: boolean) => {
    onIdealAnswersChange(
      isChecked
        ? [...idealAnswers, option]
        : idealAnswers.filter((answer) => answer !== option),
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
            option={option}
            isChecked={idealAnswers.includes(option)}
            canRemove={canRemoveOption && !idealAnswers.includes(option)}
            isReadOnly={isReadOnly}
            error={optionErrors?.[index]}
            onOptionChange={(value) => updateOption(index, value)}
            onCheckedChange={(isChecked) =>
              toggleIdealAnswer(option, isChecked)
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
