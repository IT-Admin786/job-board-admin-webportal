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
  JobCompensation,
  jobCompensationSchema,
  JobDescription,
  jobDescriptionSchema,
  JobDetails,
  jobDetailsDefaultValues,
  JobDetailsOutput,
  jobDetailsSchema,
  jobDetailsUpdateSchema,
} from "@/lib/schemas/jobs-and-applications";
import { debugLog, handleApiError } from "@/lib/utils";

export function useJobForm(job?: ApiJob) {
  const stepLength = 4;
  const isEdit = job !== undefined;
  const router = useRouter();
  const [jobId, setJobId] = useState<string | undefined>(job?.jobId);
  const [currentJob, setCurrentJob] = useState<ApiJob | undefined>(job);
  const [isJobSubmitting, setIsJobSubmitting] = useState(false);
  const [address, setAddress] = useState<Address | undefined | null>(
    job?.address,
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
      ? jobDetailsUpdateSchema.parse(job)
      : jobDetailsDefaultValues,
  });

  const descriptionForm = useForm<JobDescription>({
    resolver: zodResolver(jobDescriptionSchema),
    defaultValues: isEdit
      ? jobDescriptionSchema.extend({ description: z.string() }).parse({
          ...job,
          description: job.description ?? "",
        })
      : {
          expectedHours: null,
        },
  });

  const compensationForm = useForm<JobCompensation>({
    resolver: zodResolver(jobCompensationSchema),
    defaultValues: isEdit ? jobCompensationSchema.parse(job) : undefined,
  });

  const onDetailSubmit = async (data: JobDetailsOutput) => {
    const response = jobId
      ? await updateJob(jobId, data)
      : await createJob(data);
    if (response.success) {
      toast.success(response.message);
      setJobId(response?.data?.jobId);
      setCurrentJob(response?.data);
    } else {
      toast.error(response.message || DEFAULT_API_ERROR_MESSAGE);
      throw new Error(DEFAULT_API_ERROR_MESSAGE);
    }
  };

  const onJobUpdate = async (data: Partial<Job>) => {
    if (!jobId) {
      return toast.error("No Job found to update, Please check the job list");
    }
    const response = await updateJob(jobId, data);
    if (response.success) {
      toast.success(response.message);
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
          const triggerDescriptionSubmit = handleDescriptionSubmit(onJobUpdate);
          await triggerDescriptionSubmit();
          return isDescriptionFormValid;
        case 3:
          const triggerCompensationSubmit =
            handleCompensationSubmit(onJobUpdate);
          await triggerCompensationSubmit();
          return isCompensationFormValid;
        case 4:
          if (!jobId) {
            debugLog.error(
              "No Job ID during review, Please check the job list",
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

            const response = await updateJob(jobId, formJob);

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
