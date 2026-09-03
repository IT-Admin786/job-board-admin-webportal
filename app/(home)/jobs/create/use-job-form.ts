import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import {
  createJob,
  updateJob,
} from "@/lib/api/job-and-applications/jobs/jobs-client";
import { DEFAULT_API_ERROR_MESSAGE } from "@/lib/constants";
import {
  Job,
  JobCompensation,
  jobCompensationSchema,
  jobDefaultValues,
  JobDescription,
  jobDescriptionSchema,
  JobDetails,
  jobDetailsSchema,
} from "@/lib/schemas/jobs-and-applications";

export function useJobForm() {
  const stepLength = 4;
  const [jobId, setJobId] = useState<string>();

  const detailForm = useForm<JobDetails>({
    resolver: zodResolver(jobDetailsSchema),
    defaultValues: jobDefaultValues,
  });

  const descriptionForm = useForm<JobDescription>({
    resolver: zodResolver(jobDescriptionSchema),
    defaultValues: {
      expectedHours: 0,
    },
  });

  const compensationForm = useForm<JobCompensation>({
    resolver: zodResolver(jobCompensationSchema),
    defaultValues: {
      contractType: "",
      minPay: 0,
      maxPay: 0,
      showPayBy: "",
      paymentCycle: "",
    },
  });

  const onDetailSubmit = async (data: JobDetails) => {
    const response = jobId
      ? await updateJob(jobId, data)
      : await createJob(data);
    if (response.success) {
      toast.success(response.message);
      setJobId(response?.data?.jobId);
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
        default:
          return false;
      }
    } catch {
      return false;
    }
  };

  const isSubmitting =
    isDetailSubmitting || isDescriptionSubmitting || isCompensationSubmitting;
  return {
    detailForm,
    descriptionForm,
    compensationForm,
    stepLength,
    isSubmitting,
    stepValidations,
  };
}
