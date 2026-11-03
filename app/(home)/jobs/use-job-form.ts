import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import z from "zod";

import {
  createJob,
  updateJob,
} from "@/lib/api/job-and-applications/jobs/jobs-client";
import { DEFAULT_API_ERROR_MESSAGE, PATHS } from "@/lib/constants";
import { Address } from "@/lib/schemas/district-and-school";
import {
  ApiJob,
  Job,
  jobApiSchema,
  JobCompensation,
  jobCompensationSchema,
  JobDescription,
  jobDescriptionSchema,
  JobDetails,
  jobDetailsDefaultValues,
  JobDetailsOutput,
  jobDetailsSchema,
  jobDetailsUpdateSchema,
  JobScreeningQuestions,
  jobScreeningQuestionsSchema,
} from "@/lib/schemas/jobs-and-applications";
import { debugLog, handleApiError } from "@/lib/utils";
import { getJobScreeningQuestionFromApi } from "@/lib/utils/jobs-and-applications";

export function useJobForm(job?: ApiJob) {
  const stepLength = 5;
  const router = useRouter();
  const [currentJob, setCurrentJob] = useState<ApiJob | undefined>(job);
  const isEdit = currentJob !== undefined;
  const [isJobSubmitting, setIsJobSubmitting] = useState(false);
  const [address, setAddress] = useState<Address | undefined | null>(
    currentJob?.address,
  );
  const [selectedJobBenefitTemplate, setSelectedJobBenefitTemplate] =
    useState<string>("");
  const [selectedJobDescriptionTemplate, setSelectedJobDescriptionTemplate] =
    useState<string>("");
  const [
    selectedJobResponsibilitiesTemplate,
    setSelectedJobResponsibilitiesTemplate,
  ] = useState<string>("");
  const [selectedJobRequirementsTemplate, setSelectedJobRequirementsTemplate] =
    useState<string>("");
  const [
    selectedJobPreferredQualificationsTemplate,
    setSelectedJobPreferredQualificationsTemplate,
  ] = useState<string>("");

  const detailForm = useForm<JobDetails, unknown, JobDetailsOutput>({
    resolver: zodResolver(isEdit ? jobDetailsUpdateSchema : jobDetailsSchema),
    defaultValues: isEdit
      ? jobDetailsUpdateSchema.parse(currentJob)
      : jobDetailsDefaultValues,
  });

  const descriptionForm = useForm<JobDescription>({
    resolver: zodResolver(jobDescriptionSchema),
    defaultValues: isEdit
      ? jobDescriptionSchema.extend({ description: z.string() }).parse({
          ...currentJob,
          description: currentJob.description ?? "",
        })
      : {
          expectedHours: null,
        },
  });

  const compensationForm = useForm<JobCompensation>({
    resolver: zodResolver(jobCompensationSchema),
    defaultValues: isEdit ? jobCompensationSchema.parse(currentJob) : undefined,
  });

  const screeningForm = useForm<JobScreeningQuestions>({
    resolver: zodResolver(jobScreeningQuestionsSchema),
    defaultValues: {
      screeningQuestions:
        job?.screeningQuestions?.map(getJobScreeningQuestionFromApi) ?? [],
    },
  });

  const onDetailSubmit = async (data: JobDetailsOutput) => {
    const response = currentJob?.jobId
      ? await updateJob(currentJob.jobId, data)
      : await createJob(data);
    if (response.success) {
      toast.success(response.message);
      setCurrentJob(jobApiSchema.parse(response?.data));
    } else {
      toast.error(response.message || DEFAULT_API_ERROR_MESSAGE);
      throw new Error(DEFAULT_API_ERROR_MESSAGE);
    }
  };

  const onJobUpdate = async (data: Partial<Job>) => {
    if (!currentJob?.jobId) {
      return toast.error(
        "No Job found to update, Please check the currentJob list",
      );
    }
    const response = await updateJob(currentJob.jobId, data);
    if (response.success) {
      toast.success(response.message);
      if (response?.data) {
        setCurrentJob(jobApiSchema.parse(response.data));
      }
    } else {
      toast.error(response.message || DEFAULT_API_ERROR_MESSAGE);
      throw new Error(DEFAULT_API_ERROR_MESSAGE);
    }
  };

  const {
    handleSubmit: handleDetailSubmit,
    formState: { isSubmitting: isDetailSubmitting, isValid: isDetailFormValid },
  } = detailForm;
  const {
    handleSubmit: handleDescriptionSubmit,
    formState: {
      isSubmitting: isDescriptionSubmitting,
      isValid: isDescriptionFormValid,
    },
  } = descriptionForm;
  const {
    handleSubmit: handleCompensationSubmit,
    formState: {
      isSubmitting: isCompensationSubmitting,
      isValid: isCompensationFormValid,
    },
  } = compensationForm;

  const stepValidations = async (step: number): Promise<boolean> => {
    try {
      switch (step) {
        case 1:
          const triggerDetailSubmit = handleDetailSubmit(onDetailSubmit);
          await triggerDetailSubmit();
          return isDetailFormValid;
        case 2:
          const triggerCompensationSubmit =
            handleCompensationSubmit(onJobUpdate);
          await triggerCompensationSubmit();
          return isCompensationFormValid;
        case 3:
          const triggerDescriptionSubmit = handleDescriptionSubmit(onJobUpdate);
          await triggerDescriptionSubmit();
          return isDescriptionFormValid;
        case 4:
          return await screeningForm.trigger();
        case 5:
          if (!currentJob?.jobId) {
            debugLog.error(
              "No Job ID during review, Please check the currentJob list",
            );
            toast.error(DEFAULT_API_ERROR_MESSAGE);
            return false;
          }
          setIsJobSubmitting(true);
          try {
            const detailFormValues = detailForm.getValues();
            const formJob: Partial<Job> = {
              ...(isEdit
                ? jobDetailsUpdateSchema.parse(detailFormValues)
                : jobDetailsSchema.parse(detailFormValues)),
              ...jobDescriptionSchema
                .partial()
                .parse(descriptionForm.getValues()),
              ...jobCompensationSchema.parse(compensationForm.getValues()),
            };

            const response = await updateJob(currentJob.jobId, formJob);

            if (response.success) {
              toast.success(
                isEdit ? "Job updated successfully" : "Job posted successfully",
              );
              router.push(PATHS.JOBS_AND_APPLICATIONS.JOBS);
              return true;
            } else {
              toast.error(response.message);
              return false;
            }
          } catch (e) {
            const response = handleApiError(e);
            toast.error(response.message);
          } finally {
            setIsJobSubmitting(false);
          }

        default:
          return false;
      }
    } catch {
      return false;
    }
  };

  const isSubmitting =
    isDetailSubmitting ||
    isDescriptionSubmitting ||
    isCompensationSubmitting ||
    isJobSubmitting;
  return {
    isEdit,
    currentJob,
    detailForm,
    descriptionForm,
    compensationForm,
    screeningForm,
    stepLength,
    isSubmitting,
    stepValidations,
    address,
    setAddress,
    selectedJobBenefitTemplate,
    setSelectedJobBenefitTemplate,
    selectedJobDescriptionTemplate,
    setSelectedJobDescriptionTemplate,
    selectedJobResponsibilitiesTemplate,
    setSelectedJobResponsibilitiesTemplate,
    selectedJobRequirementsTemplate,
    setSelectedJobRequirementsTemplate,
    selectedJobPreferredQualificationsTemplate,
    setSelectedJobPreferredQualificationsTemplate,
  };
}
