"use client";

import { useState } from "react";
import { FormProvider } from "react-hook-form";

import { PageHeading } from "@/components/common/page-heading";
import {
  StepperLine,
  StepperNavigation,
  StepperSteps,
} from "@/components/common/stepper";
import { StepperProvider } from "@/components/context";
import { Card, CardContent } from "@/components/ui/card";
import { FieldSet } from "@/components/ui/field";
import { JobCompensationStep } from "@/app/(home)/jobs/job-compensation-step";
import { JobDescriptionStep } from "@/app/(home)/jobs/job-description-step";
import { JobDetailsStep } from "@/app/(home)/jobs/job-details-step";
import { JobReviewStep } from "@/app/(home)/jobs/job-review-step";
import { JobScreeningQuestionsStep } from "@/app/(home)/jobs/job-screening-questions-step";
import { useJobForm } from "@/app/(home)/jobs/use-job-form";

import { JOB_POST_FORM_STEP_LABELS } from "@/lib/constants/jobs-and-applications";
import { ApiJob } from "@/lib/schemas/jobs-and-applications";

interface JobPostFormProps {
  job?: ApiJob;
}

export function JobPostForm({ job }: JobPostFormProps) {
  const {
    isEdit,
    currentJob,
    detailForm,
    descriptionForm,
    compensationForm,
    screeningForm,
    stepLength,
    isSubmitting,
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
    stepValidations,
  } = useJobForm(job);
  const [isSimulating, setIsSimulating] = useState(false);

  return (
    <div className="space-y-4">
      <div>
        <PageHeading>{isEdit ? "Update Job" : "Create Job"}</PageHeading>
        <div className="text-muted-foreground">
          {isEdit ? "Update the job details here" : "Create a new job here"}
        </div>
      </div>

      <StepperProvider>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-center lg:gap-10">
          <div className="flex justify-center lg:sticky lg:top-4">
            <StepperLine
              validateStep={isEdit ? undefined : stepValidations}
              enableClick
              disabled={isSubmitting}
              stepLabels={JOB_POST_FORM_STEP_LABELS}
              maxStep={stepLength}
              className="lg:hidden"
            />
            <StepperLine
              validateStep={isEdit ? undefined : stepValidations}
              enableClick
              disabled={isSubmitting}
              stepLabels={JOB_POST_FORM_STEP_LABELS}
              maxStep={stepLength}
              orientation="vertical"
              className="hidden lg:flex"
            />
          </div>
          <Card className="mx-auto w-full max-w-2xl overflow-visible lg:mx-0">
            <CardContent className="space-y-4">
              <FieldSet>
                <StepperSteps
                  stepLength={stepLength}
                  steps={[
                    <FormProvider {...detailForm} key={"job-detail-form"}>
                      <JobDetailsStep
                        address={address}
                        setAddress={setAddress}
                        job={job}
                        isEdit={isEdit}
                      />
                    </FormProvider>,
                    <FormProvider
                      {...compensationForm}
                      key={"job-compensation-form"}
                    >
                      <JobCompensationStep />
                    </FormProvider>,
                    <FormProvider
                      {...descriptionForm}
                      key={"job-description-form"}
                    >
                      <JobDescriptionStep
                        job={currentJob}
                        selectedJobBenefitTemplate={selectedJobBenefitTemplate}
                        setSelectedJobBenefitTemplate={
                          setSelectedJobBenefitTemplate
                        }
                        selectedJobDescriptionTemplate={
                          selectedJobDescriptionTemplate
                        }
                        setSelectedJobDescriptionTemplate={
                          setSelectedJobDescriptionTemplate
                        }
                        selectedJobResponsibilitiesTemplate={
                          selectedJobResponsibilitiesTemplate
                        }
                        setSelectedJobResponsibilitiesTemplate={
                          setSelectedJobResponsibilitiesTemplate
                        }
                        selectedJobRequirementsTemplate={
                          selectedJobRequirementsTemplate
                        }
                        setSelectedJobRequirementsTemplate={
                          setSelectedJobRequirementsTemplate
                        }
                        selectedJobPreferredQualificationsTemplate={
                          selectedJobPreferredQualificationsTemplate
                        }
                        setSelectedJobPreferredQualificationsTemplate={
                          setSelectedJobPreferredQualificationsTemplate
                        }
                      />
                    </FormProvider>,
                    <FormProvider
                      {...screeningForm}
                      key={"job-screening-questions-form"}
                    >
                      <JobScreeningQuestionsStep
                        onSimulationChange={setIsSimulating}
                      />
                    </FormProvider>,
                    <JobReviewStep
                      key={"job-review-step"}
                      detailControl={detailForm.control}
                      descriptionControl={descriptionForm.control}
                      compensationControl={compensationForm.control}
                    />,
                  ]}
                />
              </FieldSet>

              {!isSimulating && (
                <StepperNavigation
                  validateNext={stepValidations}
                  nextLabel={isEdit ? "Update" : undefined}
                  saveLabel="Done"
                  maxStep={stepLength}
                  isLoading={isSubmitting}
                  className="py-0"
                />
              )}
            </CardContent>
          </Card>
        </div>
      </StepperProvider>
    </div>
  );
}
