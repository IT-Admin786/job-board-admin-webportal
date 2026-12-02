"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import {
  skipToken,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";

import { Modal, ModalHeader, SelectWithLabel } from "@/components/common";
import InputWithLabel from "@/components/common/input-with-label";
import { SwitchInput } from "@/components/common/switch-input";
import { TextareaWithLabel } from "@/components/common/textarea-with-label";
import { Button } from "@/components/ui/button";
import { DialogFooter } from "@/components/ui/dialog";
import { FieldError } from "@/components/ui/field";
import { Spinner } from "@/components/ui/spinner";
import { JobScreeningOptionsField } from "@/app/(home)/jobs/job-screening-options-field";
import { saveScreeningQuestion } from "@/app/(home)/screening-questions/save-screening-question";

import { fetchAllPages } from "@/lib/api/common";
import { getScreeningQuestionCategoriesClient } from "@/lib/api/job-and-applications/screening-question-categories";
import { getScreeningQuestionOptionsClient } from "@/lib/api/job-and-applications/screening-questions";
import {
  JOB_SCREENING_MIN_OPTIONS,
  JOB_SCREENING_OPTION_RESPONSE_TYPES,
  JOB_SCREENING_QUESTION_INPUT_TYPE_OPTIONS,
  JOB_SCREENING_QUESTION_MAX_LENGTH,
  JOB_SCREENING_QUESTIONS_FETCH_LIMIT,
  SCREENING_QUESTION_OPTIONS_FETCH_LIMIT,
} from "@/lib/constants/jobs-and-applications";
import {
  ApiScreeningQuestion,
  ApiScreeningQuestionOption,
  screeningQuestionDefaultValue,
  ScreeningQuestionFormValues,
  screeningQuestionSchema,
} from "@/lib/schemas/jobs-and-applications/screening-question";
import { ModalPropsWithoutChildren, StatusEnum } from "@/lib/types";
import { cn, getApiMessage } from "@/lib/utils";

const categoryQuery = { status: StatusEnum.ALL };

type ScreeningQuestionSavedHandler = (
  screeningQuestionId: string,
  values: ScreeningQuestionFormValues,
) => void;

interface ScreeningQuestionModalProps extends ModalPropsWithoutChildren {
  screeningQuestion?: ApiScreeningQuestion;
  onSaved?: ScreeningQuestionSavedHandler;
}

export function ScreeningQuestionModal({
  screeningQuestion,
  onSaved,
  ...props
}: ScreeningQuestionModalProps) {
  const screeningQuestionId = screeningQuestion?.screeningQuestionId;
  const { data: optionsResponse, isLoading } = useQuery({
    queryKey: ["screening-question-options", { screeningQuestionId }],
    queryFn: screeningQuestionId
      ? () =>
          getScreeningQuestionOptionsClient({
            screeningQuestionId,
            limit: SCREENING_QUESTION_OPTIONS_FETCH_LIMIT,
          })
      : skipToken,
  });
  const optionsError =
    optionsResponse && !optionsResponse.success
      ? getApiMessage(optionsResponse)
      : undefined;

  if (isLoading || optionsError) {
    return (
      <Modal {...props} className="sm:max-w-lg">
        <ScreeningQuestionModalHeader isEdit={Boolean(screeningQuestion)} />
        {isLoading && <Spinner className="mx-auto" />}
        {optionsError && <FieldError>{optionsError}</FieldError>}
      </Modal>
    );
  }

  return (
    <ScreeningQuestionFormModal
      {...props}
      screeningQuestion={screeningQuestion}
      savedOptions={optionsResponse?.data ?? []}
      onSaved={onSaved}
    />
  );
}

interface ScreeningQuestionModalHeaderProps {
  isEdit: boolean;
}

function ScreeningQuestionModalHeader({
  isEdit,
}: ScreeningQuestionModalHeaderProps) {
  return (
    <ModalHeader
      title={`${isEdit ? "Update" : "Add"} Screening Question`}
      subtitle="Write a reusable question for job applicants"
    />
  );
}

interface ScreeningQuestionFormModalProps extends ModalPropsWithoutChildren {
  screeningQuestion?: ApiScreeningQuestion;
  savedOptions: ApiScreeningQuestionOption[];
  onSaved?: ScreeningQuestionSavedHandler;
}

function ScreeningQuestionFormModal({
  screeningQuestion,
  savedOptions,
  onSaved,
  ...props
}: ScreeningQuestionFormModalProps) {
  const { onClose } = props;
  const router = useRouter();
  const queryClient = useQueryClient();
  const { data: categoriesResponse, isLoading: areCategoriesLoading } =
    useQuery({
      queryKey: ["screening-question-categories", categoryQuery],
      queryFn: () =>
        fetchAllPages(
          (pageQuery) =>
            getScreeningQuestionCategoriesClient({
              ...categoryQuery,
              ...pageQuery,
            }),
          JOB_SCREENING_QUESTIONS_FETCH_LIMIT,
        ),
    });
  const categoriesError =
    categoriesResponse && !categoriesResponse.success
      ? getApiMessage(categoriesResponse)
      : undefined;
  const categoryOptions = (categoriesResponse?.data ?? [])
    .filter(
      ({ screeningQuestionCategoryId, deactivatedAt }) =>
        !deactivatedAt ||
        screeningQuestionCategoryId ===
          screeningQuestion?.screeningQuestionCategoryId,
    )
    .map(({ screeningQuestionCategoryId, name, deactivatedAt }) => ({
      value: screeningQuestionCategoryId,
      label: deactivatedAt ? `${name} (Inactive)` : name,
    }));
  const {
    handleSubmit,
    control,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<ScreeningQuestionFormValues>({
    resolver: zodResolver(screeningQuestionSchema),
    defaultValues: screeningQuestion
      ? {
          screeningQuestionCategoryId:
            screeningQuestion.screeningQuestionCategoryId,
          label: screeningQuestion.label,
          question: screeningQuestion.question,
          inputType: screeningQuestion.inputType,
          deactivated: Boolean(screeningQuestion.deactivatedAt),
          options: savedOptions.map(
            ({ screeningQuestionOptionId, value, label }) => ({
              screeningQuestionOptionId,
              value,
              label,
            }),
          ),
        }
      : screeningQuestionDefaultValue,
  });
  const inputType = useWatch({ control, name: "inputType" });
  const hasOptions = JOB_SCREENING_OPTION_RESPONSE_TYPES.includes(inputType);
  const [screeningQuestionId, setScreeningQuestionId] = useState(
    screeningQuestion?.screeningQuestionId,
  );

  const { mutateAsync: saveQuestion } = useMutation({
    mutationFn: (values: ScreeningQuestionFormValues) =>
      saveScreeningQuestion(values, screeningQuestionId),
  });

  const onSubmit = async (values: ScreeningQuestionFormValues) => {
    const result = await saveQuestion(values);
    setScreeningQuestionId(result.screeningQuestionId);

    if (!result.success) {
      toast.error(result.message);
      return;
    }
    await Promise.all([
      queryClient.invalidateQueries({ queryKey: ["screening-questions"] }),
      queryClient.invalidateQueries({
        queryKey: ["screening-question-options"],
      }),
    ]);
    onClose();
    router.refresh();
    toast.success(result.message);
    if (result.screeningQuestionId) {
      onSaved?.(result.screeningQuestionId, values);
    }
  };

  return (
    <Modal
      {...props}
      onClose={() => !isSubmitting && onClose()}
      isDissmissable={!isSubmitting}
      className={hasOptions ? "sm:max-w-3xl" : "sm:max-w-lg"}
    >
      <ScreeningQuestionModalHeader isEdit={Boolean(screeningQuestion)} />
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-4"
        autoComplete="off"
      >
        <div className="flex flex-col gap-4">
          <Controller
            name="deactivated"
            control={control}
            render={({ field, fieldState }) => (
              <SwitchInput
                label="Status"
                orientation="horizontal"
                startLabel={field.value ? "Inactive" : "Active"}
                checked={!field.value}
                onCheckedChange={(checked) => field.onChange(!checked)}
                disabled={isSubmitting}
                error={fieldState.error?.message}
              />
            )}
          />
          <div className={cn("grid gap-6", hasOptions && "md:grid-cols-2")}>
            <div className="space-y-6 px-2">
              <Controller
                name="screeningQuestionCategoryId"
                control={control}
                render={({ field, fieldState }) => (
                  <SelectWithLabel
                    label="Category"
                    placeholder="Select a category"
                    emptyText={categoriesError ?? "No Categories Found"}
                    isLoading={areCategoriesLoading}
                    loadingText="Loading Categories..."
                    comboboxProps={{
                      items: categoryOptions,
                      onValueChange: (option) =>
                        field.onChange(option ? String(option.value) : null),
                      value:
                        categoryOptions.find(
                          (option) => option.value === field.value,
                        ) ?? null,
                      disabled: isSubmitting,
                    }}
                    error={fieldState.error?.message ?? categoriesError}
                  />
                )}
              />

              <Controller
                name="label"
                control={control}
                render={({ field, fieldState }) => (
                  <InputWithLabel
                    label="Label"
                    inputProps={{
                      ...field,
                      autoComplete: "off",
                      placeholder: "e.g. Years of Experience",
                      disabled: isSubmitting,
                    }}
                    required
                    error={fieldState.error?.message}
                  />
                )}
              />

              <Controller
                name="question"
                control={control}
                render={({ field, fieldState }) => (
                  <TextareaWithLabel
                    label={`Question (${field.value.length}/${JOB_SCREENING_QUESTION_MAX_LENGTH})`}
                    textareaProps={{
                      ...field,
                      autoComplete: "off",
                      placeholder:
                        "e.g. How many years of {skill} experience do you have?",
                      maxLength: JOB_SCREENING_QUESTION_MAX_LENGTH,
                      disabled: isSubmitting,
                    }}
                    required
                    error={fieldState.error?.message}
                  />
                )}
              />

              <Controller
                name="inputType"
                control={control}
                render={({ field, fieldState }) => (
                  <SelectWithLabel
                    label="Input Type"
                    placeholder="Select input type"
                    emptyText="No Input Types Found"
                    comboboxProps={{
                      items: JOB_SCREENING_QUESTION_INPUT_TYPE_OPTIONS,
                      onValueChange: (option) => {
                        if (!option) return;
                        const isOptionType =
                          JOB_SCREENING_OPTION_RESPONSE_TYPES.includes(
                            option.value,
                          );
                        field.onChange(option.value);
                        if (!isOptionType) {
                          setValue("options", []);
                        } else if (!hasOptions) {
                          setValue(
                            "options",
                            Array.from(
                              { length: JOB_SCREENING_MIN_OPTIONS },
                              () => ({ value: "", label: "" }),
                            ),
                          );
                        }
                      },
                      value:
                        JOB_SCREENING_QUESTION_INPUT_TYPE_OPTIONS.find(
                          (option) => option.value === field.value,
                        ) ?? null,
                      disabled: isSubmitting,
                    }}
                    comboInputProps={{ showClear: false }}
                    error={fieldState.error?.message}
                    required
                  />
                )}
              />
            </div>
            {hasOptions && (
              <div>
                <Controller
                  name="options"
                  control={control}
                  render={({ field }) => (
                    <JobScreeningOptionsField
                      options={field.value}
                      onOptionsChange={field.onChange}
                      isReadOnly={isSubmitting}
                      error={errors.options?.message}
                      optionErrors={field.value.map(
                        (_, index) => errors.options?.[index]?.label?.message,
                      )}
                    />
                  )}
                />
              </div>
            )}
          </div>
        </div>

        <DialogFooter>
          <Button type="submit" loading={isSubmitting}>
            Save
          </Button>
        </DialogFooter>
      </form>
    </Modal>
  );
}
