"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { Fragment, ReactNode, useEffect, useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { toast } from "sonner";

import { PageHeading } from "@/components/common";
import {
  StepperLine,
  StepperNavigation,
  StepperSteps,
} from "@/components/common/stepper";
import { StepperProvider } from "@/components/context";
import { Card, CardContent } from "@/components/ui/card";

import {
  createContact,
  syncContactAddressLanguageInfo,
  syncContactEducationInfo,
  syncContactExperienceInfo,
  syncContactInfo,
  updateContact,
} from "@/lib/api/auth/contacts";
import { uploadMedia } from "@/lib/api/master-management/media";
import { DEFAULT_API_ERROR_MESSAGE, PATHS } from "@/lib/constants";
import {
  ApiContact,
  contactAddressLanguageInfoSchema,
  contactEducationInfoSchema,
  contactExperienceInfoSchema,
  ContactInfo,
  contactInfoSchema,
  CreateUpdateContact,
  createUpdateContactSchema,
  getContactAddressLanguageInfoDefaultValues,
  getContactEducationInfoDefaultValues,
  getContactExperienceInfoDefaultValues,
  getContactInfoDefaultValues,
  getCreateUpdateContactDefaultValues,
} from "@/lib/schemas/auth/contact";
import { ApiContactAddress } from "@/lib/schemas/auth/contact-address";
import { ApiContactCertification } from "@/lib/schemas/auth/contact-certification";
import { ApiContactEducation } from "@/lib/schemas/auth/contact-education";
import { ApiContactEmploymentHistory } from "@/lib/schemas/auth/contact-employment-history";
import { ApiContactLanguage } from "@/lib/schemas/auth/contact-language";
import { ApiContactReference } from "@/lib/schemas/auth/contact-reference";
import { getApiMessage, getFullName } from "@/lib/utils";
import { useContactStepForm } from "@/hooks/use-contact-step-form";
import ContactAddressLanguageStep from "./contact-address-language-step";
import ContactDetailsStep from "./contact-details-step";
import ContactEducationStep from "./contact-education-step";
import ContactExperienceStep from "./contact-experience-step";
import ContactInfoStep from "./contact-info-step";

const getSavedContactInfo = ({
  emails,
  mobiles,
}: ContactInfo): ContactInfo => ({
  emails: emails.filter((email) => email.emailId),
  mobiles: mobiles.filter((mobile) => mobile.mobileId),
});

interface ContactFormStep {
  label: string;
  content: ReactNode;
  save: () => Promise<boolean>;
}

interface ContactFormProps {
  contact?: ApiContact;
  educations?: ApiContactEducation[];
  certifications?: ApiContactCertification[];
  employmentHistories?: ApiContactEmploymentHistory[];
  references?: ApiContactReference[];
  addresses?: ApiContactAddress[];
  languages?: ApiContactLanguage[];
}

export function ContactForm({
  contact,
  educations,
  certifications,
  employmentHistories,
  references,
  addresses,
  languages,
}: ContactFormProps) {
  const router = useRouter();

  const isEdit = contact !== undefined;

  const [contactId, setContactId] = useState(contact?.contactId);

  const contactDetailsForm = useForm<CreateUpdateContact>({
    resolver: zodResolver(createUpdateContactSchema),
    defaultValues: getCreateUpdateContactDefaultValues(contact),
  });

  const { reset: contactDetailsReset } = contactDetailsForm;

  const { mutateAsync: createContactMutation, isPending: isCreating } =
    useMutation({
      mutationFn: createContact,
    });

  const { mutateAsync: updateContactMutation, isPending: isUpdating } =
    useMutation({
      mutationFn: updateContact,
    });

  const { mutateAsync: uploadMediaMutation, isPending: isUploading } =
    useMutation({
      mutationFn: uploadMedia,
    });

  const initialContactInfo = getContactInfoDefaultValues(
    contact?.contactId ?? "",
    contact,
  );

  const contactInfoStep = useContactStepForm({
    contactId,
    schema: contactInfoSchema,
    defaultValues: initialContactInfo,
    savedValues: getSavedContactInfo(initialContactInfo),
    sync: syncContactInfo,
    successMessage: "Emails and phone numbers saved successfully",
  });

  const contactEducationStep = useContactStepForm({
    contactId,
    schema: contactEducationInfoSchema,
    defaultValues: getContactEducationInfoDefaultValues(
      educations,
      certifications,
    ),
    sync: syncContactEducationInfo,
    successMessage: "Education and certifications saved successfully",
  });

  const contactExperienceStep = useContactStepForm({
    contactId,
    schema: contactExperienceInfoSchema,
    defaultValues: getContactExperienceInfoDefaultValues(
      employmentHistories,
      references,
    ),
    sync: syncContactExperienceInfo,
    successMessage: "Employment history and references saved successfully",
  });

  const contactAddressLanguageStep = useContactStepForm({
    contactId,
    schema: contactAddressLanguageInfoSchema,
    defaultValues: getContactAddressLanguageInfoDefaultValues(
      addresses,
      languages,
    ),
    sync: syncContactAddressLanguageInfo,
    successMessage: "Addresses and languages saved successfully",
  });

  const isSubmitting =
    isUploading ||
    isCreating ||
    isUpdating ||
    contactInfoStep.isPending ||
    contactEducationStep.isPending ||
    contactExperienceStep.isPending ||
    contactAddressLanguageStep.isPending;

  const handleSaveContactDetails = async () => {
    const isValid = await contactDetailsForm.trigger();
    if (!isValid) {
      return false;
    }

    let success = false;
    let message = DEFAULT_API_ERROR_MESSAGE;

    const { profileFile, ...values } = contactDetailsForm.getValues();
    let profileUrl = values.profileUrl || null;

    if (profileFile) {
      const uploadResponse = await uploadMediaMutation({
        file: profileFile,
        altText: getFullName(values.firstName, values.lastName),
      });

      if (!uploadResponse.success || !uploadResponse.data) {
        toast.error(getApiMessage(uploadResponse));
        return false;
      }

      profileUrl = uploadResponse.data.fileUrl;
      contactDetailsForm.setValue("profileUrl", profileUrl);
      contactDetailsForm.setValue("profileFile", null);
    }

    const payload = { ...values, profileUrl };

    if (contactId) {
      const response = await updateContactMutation({
        contactId,
        contact: payload,
      });

      success = response.success;
      message = getApiMessage(response);
    } else {
      const response = await createContactMutation(payload);
      const createdContactId = response.data?.contactId;

      success = response.success && Boolean(createdContactId);
      message = getApiMessage(response);

      if (success && createdContactId) {
        setContactId(createdContactId);
        contactInfoStep.form.reset(
          getContactInfoDefaultValues(createdContactId),
        );
      }
    }

    if (success) {
      toast.success(message);
      return true;
    } else {
      toast.error(message);
      return false;
    }
  };

  const handleFinish = async () => {
    const isSaved = await contactAddressLanguageStep.save();

    if (isSaved) {
      router.push(PATHS.CONTACT.CONTACT_LIST);
    }

    return isSaved;
  };

  const steps: ContactFormStep[] = [
    {
      label: "Details",
      save: handleSaveContactDetails,
      content: (
        <FormProvider {...contactDetailsForm}>
          <ContactDetailsStep contact={contact} disabled={isSubmitting} />
        </FormProvider>
      ),
    },
    {
      label: "Contacts",
      save: contactInfoStep.save,
      content: (
        <FormProvider {...contactInfoStep.form}>
          <ContactInfoStep
            contactId={contactId ?? ""}
            disabled={isSubmitting}
          />
        </FormProvider>
      ),
    },
    {
      label: "Education",
      save: contactEducationStep.save,
      content: (
        <FormProvider {...contactEducationStep.form}>
          <ContactEducationStep
            contactId={contactId ?? ""}
            disabled={isSubmitting}
          />
        </FormProvider>
      ),
    },
    {
      label: "Experience",
      save: contactExperienceStep.save,
      content: (
        <FormProvider {...contactExperienceStep.form}>
          <ContactExperienceStep
            contactId={contactId ?? ""}
            disabled={isSubmitting}
          />
        </FormProvider>
      ),
    },
    {
      label: "Address",
      save: handleFinish,
      content: (
        <FormProvider {...contactAddressLanguageStep.form}>
          <ContactAddressLanguageStep
            contactId={contactId ?? ""}
            disabled={isSubmitting}
          />
        </FormProvider>
      ),
    },
  ];

  const stepLength = steps.length;

  const stepValidations = async (stepNumber: number): Promise<boolean> => {
    try {
      return (await steps[stepNumber - 1]?.save()) ?? false;
    } catch {
      return false;
    }
  };

  useEffect(() => {
    if (isEdit) {
      contactDetailsReset(getCreateUpdateContactDefaultValues(contact));
    }
  }, [contact, isEdit, contactDetailsReset]);

  return (
    <div className="space-y-4">
      <div>
        <PageHeading>
          {isEdit
            ? `Update "${getFullName(contact.firstName, contact.lastName)}"`
            : "Create Contact"}
        </PageHeading>

        <div className="text-muted-foreground">
          {isEdit
            ? "Update the contact details here"
            : "Create a new contact here"}
        </div>
      </div>

      <StepperProvider>
        <div className="flex justify-center">
          <StepperLine
            validateStep={isEdit ? undefined : stepValidations}
            enableClick
            disabled={isSubmitting}
            stepLabels={steps.map((step) => step.label)}
            maxStep={stepLength}
          />
        </div>

        <Card className="max-w-4xl mx-auto">
          <CardContent className="space-y-4">
            <StepperSteps
              stepLength={stepLength}
              steps={steps.map((step) => (
                <Fragment key={step.label}>{step.content}</Fragment>
              ))}
            />

            <StepperNavigation
              validateNext={stepValidations}
              nextLabel={isEdit ? "Update" : undefined}
              saveLabel="Done"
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
