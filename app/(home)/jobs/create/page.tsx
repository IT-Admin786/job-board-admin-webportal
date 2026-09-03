"use client";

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
import { JobCompensationStep } from "@/app/(home)/jobs/create/job-compensation-step";
import { JobDescriptionStep } from "@/app/(home)/jobs/create/job-description-step";
import { JobDetailsStep } from "@/app/(home)/jobs/create/job-details-step";
import { JobReviewStep } from "@/app/(home)/jobs/create/job-review-step";

import { useJobForm } from "./use-job-form";

export default function JobsCreatePage() {
  const {
    detailForm,
    descriptionForm,
    compensationForm,
    stepLength,
    isSubmitting,
    stepValidations,
  } = useJobForm();

  return (
    <div className="space-y-4">
      <div>
        <PageHeading>Create Job</PageHeading>
        <div className="text-muted-foreground">Create a new job here</div>
      </div>

      <StepperProvider>
        <div className="flex justify-center">
          <StepperLine
            validateStep={stepValidations}
            enableClick
            stepLabels={["Details", "Description", "Compensation", "Review"]}
            maxStep={stepLength}
          />
        </div>
        <Card className="max-w-2xl mx-auto">
          <CardContent className="space-y-4">
            <FieldSet>
              <StepperSteps
                stepLength={stepLength}
                steps={[
                  <FormProvider {...detailForm} key={"job-detail-form"}>
                    <JobDetailsStep />
                  </FormProvider>,
                  <FormProvider
                    {...descriptionForm}
                    key={"job-description-form"}
                  >
                    <JobDescriptionStep />
                  </FormProvider>,
                  <FormProvider
                    {...compensationForm}
                    key={"job-compensation-form"}
                  >
                    <JobCompensationStep />
                  </FormProvider>,
                  <JobReviewStep key={"job-review-step"} />,
                ]}
              />
            </FieldSet>

            <StepperNavigation
              validateNext={stepValidations}
              maxStep={stepLength}
              isLoading={isSubmitting}
              className="py-0"
            />
          </CardContent>
        </Card>
      </StepperProvider>
    </div>
  );
}
