"use client";

import { Plus, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

import {
  JOB_SCREENING_MAX_OPTIONS,
  JOB_SCREENING_MIN_OPTIONS,
  JOB_SCREENING_OPTION_MAX_LENGTH,
} from "@/lib/constants/jobs-and-applications";

interface JobScreeningOptionsFieldProps {
  options: string[];
  idealAnswer?: string | null;
  onOptionsChange: (options: string[]) => void;
  onIdealAnswerChange: (idealAnswer: string | null) => void;
  isReadOnly?: boolean;
  error?: string;
  optionErrors?: (string | undefined)[];
}

export function JobScreeningOptionsField({
  options,
  idealAnswer,
  onOptionsChange,
  onIdealAnswerChange,
  isReadOnly = false,
  error,
  optionErrors,
}: JobScreeningOptionsFieldProps) {
  const idealAnswerIndex = idealAnswer ? options.indexOf(idealAnswer) : -1;
  const canRemoveOption = options.length > JOB_SCREENING_MIN_OPTIONS;
  const canAddOption = options.length < JOB_SCREENING_MAX_OPTIONS;

  const updateOption = (index: number, value: string) => {
    onOptionsChange(
      options.map((option, optionIndex) =>
        optionIndex === index ? value : option,
      ),
    );
    if (index === idealAnswerIndex) {
      onIdealAnswerChange(value.trim() ? value : null);
    }
  };

  const removeOption = (index: number) => {
    onOptionsChange(options.filter((_, optionIndex) => optionIndex !== index));
    if (index === idealAnswerIndex) {
      onIdealAnswerChange(null);
    }
  };

  const addOption = () => {
    onOptionsChange([...options, ""]);
  };

  return (
    <Field>
      <FieldLabel required={!isReadOnly}>Options</FieldLabel>
      <FieldDescription>
        Select the radio next to an option to mark it as the ideal answer.
      </FieldDescription>

      <RadioGroup
        value={idealAnswerIndex === -1 ? "" : String(idealAnswerIndex)}
        onValueChange={(value) => onIdealAnswerChange(options[Number(value)])}
        className="gap-3"
      >
        {options.map((option, index) => {
          const radioId = `screening-option-${index}`;
          return (
            <div key={index} className="space-y-1">
              <div className="flex items-center gap-3">
                <RadioGroupItem
                  id={radioId}
                  value={String(index)}
                  disabled={!option.trim()}
                  aria-label={`Mark option ${index + 1} as ideal answer`}
                />
                {isReadOnly ? (
                  <Label htmlFor={radioId} className="font-normal">
                    {option}
                  </Label>
                ) : (
                  <>
                    <Input
                      value={option}
                      onChange={(e) => updateOption(index, e.target.value)}
                      placeholder={`Option ${index + 1}`}
                      maxLength={JOB_SCREENING_OPTION_MAX_LENGTH}
                      autoComplete="off"
                      aria-invalid={Boolean(optionErrors?.[index])}
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-sm"
                      className="text-muted-foreground hover:text-destructive"
                      onClick={() => removeOption(index)}
                      disabled={!canRemoveOption}
                      aria-label={`Remove option ${index + 1}`}
                    >
                      <Trash2 size={14} />
                    </Button>
                  </>
                )}
              </div>
              {optionErrors?.[index] && (
                <FieldError className="ml-7">{optionErrors[index]}</FieldError>
              )}
            </div>
          );
        })}
      </RadioGroup>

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
