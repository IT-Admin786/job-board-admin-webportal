"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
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
  ContactAddressLanguageInfo,
  contactAddressLanguageInfoSchema,
  ContactEducationInfo,
  contactEducationInfoSchema,
  ContactExperienceInfo,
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
import ContactAddressLanguageStep from "./contact-address-language-step";
import ContactDetailsStep from "./contact-details-step";
import ContactEducationStep from "./contact-education-step";
import ContactExperienceStep from "./contact-experience-step";
import ContactInfoStep from "./contact-info-step";

const CONTACT_FORM_STEP_LABELS = [
  "Details",
  "Contacts",
  "Education",
  "Experience",
  "Address",
];

const getSavedContactInfo = ({
  emails,
  mobiles,
}: ContactInfo): ContactInfo => ({
  emails: emails.filter((email) => email.emailId),
  mobiles: mobiles.filter((mobile) => mobile.mobileId),
});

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
  const stepLength = CONTACT_FORM_STEP_LABELS.length;

  const [contactId, setContactId] = useState(contact?.contactId);

  // Step 1: Contact Details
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

  const handleCreateContact = async () => {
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
        contactInfoForm.reset(getContactInfoDefaultValues(createdContactId));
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

  // Step 2: Emails and Phone Numbers
  const initialContactInfo = getContactInfoDefaultValues(
    contact?.contactId ?? "",
    contact,
  );

  const contactInfoForm = useForm<ContactInfo>({
    resolver: zodResolver(contactInfoSchema),
    defaultValues: initialContactInfo,
  });

  const savedContactInfoRef = useRef<ContactInfo>(
    getSavedContactInfo(initialContactInfo),
  );

  const { mutateAsync: syncContactInfoMutation, isPending: isSyncing } =
    useMutation({
      mutationFn: syncContactInfo,
    });

  const handleSaveContactInfo = async () => {
    if (!contactId) {
      toast.error("Please complete step 1 first");
      return false;
    }

    const isValid = await contactInfoForm.trigger();
    if (!isValid) {
      return false;
    }

    const { emails, mobiles } = contactInfoSchema.parse(
      contactInfoForm.getValues(),
    );

    const result = await syncContactInfoMutation({
      contactId,
      emails: { saved: savedContactInfoRef.current.emails, current: emails },
      mobiles: {
        saved: savedContactInfoRef.current.mobiles,
        current: mobiles,
      },
    });

    savedContactInfoRef.current = {
      emails: result.emails.saved,
      mobiles: result.mobiles.saved,
    };

    contactInfoForm.reset({
      emails: result.emails.current,
      mobiles: result.mobiles.current,
    });

    if (result.errors.length > 0) {
      toast.error(result.errors[0]);
      return false;
    }

    toast.success("Emails and phone numbers saved successfully");
    return true;
  };

  // Step 3: Education and Certifications
  const initialContactEducationInfo = getContactEducationInfoDefaultValues(
    educations,
    certifications,
  );

  const contactEducationInfoForm = useForm<ContactEducationInfo>({
    resolver: zodResolver(contactEducationInfoSchema),
    defaultValues: initialContactEducationInfo,
  });

  const savedContactEducationInfoRef = useRef<ContactEducationInfo>(
    initialContactEducationInfo,
  );

  const {
    mutateAsync: syncContactEducationInfoMutation,
    isPending: isSyncingEducationInfo,
  } = useMutation({
    mutationFn: syncContactEducationInfo,
  });

  const handleSaveContactEducationInfo = async () => {
    if (!contactId) {
      toast.error("Please complete step 1 first");
      return false;
    }

    const isValid = await contactEducationInfoForm.trigger();
    if (!isValid) {
      return false;
    }

    const { educations, certifications } = contactEducationInfoSchema.parse(
      contactEducationInfoForm.getValues(),
    );

    const result = await syncContactEducationInfoMutation({
      contactId,
      educations: {
        saved: savedContactEducationInfoRef.current.educations,
        current: educations,
      },
      certifications: {
        saved: savedContactEducationInfoRef.current.certifications,
        current: certifications,
      },
    });

    savedContactEducationInfoRef.current = {
      educations: result.educations.saved,
      certifications: result.certifications.saved,
    };

    contactEducationInfoForm.reset({
      educations: result.educations.current,
      certifications: result.certifications.current,
    });

    if (result.errors.length > 0) {
      toast.error(result.errors[0]);
      return false;
    }

    toast.success("Education and certifications saved successfully");
    return true;
  };

  // Step 4: Employment History and References
  const initialContactExperienceInfo = getContactExperienceInfoDefaultValues(
    employmentHistories,
    references,
  );

  const contactExperienceInfoForm = useForm<ContactExperienceInfo>({
    resolver: zodResolver(contactExperienceInfoSchema),
    defaultValues: initialContactExperienceInfo,
  });

  const savedContactExperienceInfoRef = useRef<ContactExperienceInfo>(
    initialContactExperienceInfo,
  );

  const {
    mutateAsync: syncContactExperienceInfoMutation,
    isPending: isSyncingExperienceInfo,
  } = useMutation({
    mutationFn: syncContactExperienceInfo,
  });

  const handleSaveContactExperienceInfo = async () => {
    if (!contactId) {
      toast.error("Please complete step 1 first");
      return false;
    }

    const isValid = await contactExperienceInfoForm.trigger();
    if (!isValid) {
      return false;
    }

    const { employmentHistories, references } =
      contactExperienceInfoSchema.parse(contactExperienceInfoForm.getValues());

    const result = await syncContactExperienceInfoMutation({
      contactId,
      employmentHistories: {
        saved: savedContactExperienceInfoRef.current.employmentHistories,
        current: employmentHistories,
      },
      references: {
        saved: savedContactExperienceInfoRef.current.references,
        current: references,
      },
    });

    savedContactExperienceInfoRef.current = {
      employmentHistories: result.employmentHistories.saved,
      references: result.references.saved,
    };

    contactExperienceInfoForm.reset({
      employmentHistories: result.employmentHistories.current,
      references: result.references.current,
    });

    if (result.errors.length > 0) {
      toast.error(result.errors[0]);
      return false;
    }

    toast.success("Employment history and references saved successfully");
    return true;
  };

  // Step 5: Addresses and Languages
  const initialContactAddressLanguageInfo =
    getContactAddressLanguageInfoDefaultValues(addresses, languages);

  const contactAddressLanguageInfoForm = useForm<ContactAddressLanguageInfo>({
    resolver: zodResolver(contactAddressLanguageInfoSchema),
    defaultValues: initialContactAddressLanguageInfo,
  });

  const savedContactAddressLanguageInfoRef = useRef<ContactAddressLanguageInfo>(
    initialContactAddressLanguageInfo,
  );

  const {
    mutateAsync: syncContactAddressLanguageInfoMutation,
    isPending: isSyncingAddressLanguageInfo,
  } = useMutation({
    mutationFn: syncContactAddressLanguageInfo,
  });

  const handleSaveContactAddressLanguageInfo = async () => {
    if (!contactId) {
      toast.error("Please complete step 1 first");
      return false;
    }

    const isValid = await contactAddressLanguageInfoForm.trigger();
    if (!isValid) {
      return false;
    }

    const { addresses, languages } = contactAddressLanguageInfoSchema.parse(
      contactAddressLanguageInfoForm.getValues(),
    );

    const result = await syncContactAddressLanguageInfoMutation({
      contactId,
      addresses: {
        saved: savedContactAddressLanguageInfoRef.current.addresses,
        current: addresses,
      },
      languages: {
        saved: savedContactAddressLanguageInfoRef.current.languages,
        current: languages,
      },
    });

    savedContactAddressLanguageInfoRef.current = {
      addresses: result.addresses.saved,
      languages: result.languages.saved,
    };

    contactAddressLanguageInfoForm.reset({
      addresses: result.addresses.current,
      languages: result.languages.current,
    });

    if (result.errors.length > 0) {
      toast.error(result.errors[0]);
      return false;
    }

    toast.success("Addresses and languages saved successfully");
    return true;
  };

  const isSubmitting =
    isUploading ||
    isCreating ||
    isUpdating ||
    isSyncing ||
    isSyncingEducationInfo ||
    isSyncingExperienceInfo ||
    isSyncingAddressLanguageInfo;

  const stepValidations = async (step: number): Promise<boolean> => {
    try {
      switch (step) {
        case 1:
          return handleCreateContact();
        case 2:
          return handleSaveContactInfo();
        case 3:
          return handleSaveContactEducationInfo();
        case 4:
          return handleSaveContactExperienceInfo();
        case 5:
          return handleFinish();
        default:
          return false;
      }
    } catch {
      return false;
    }
  };

  const handleFinish = async () => {
    const isSaved = await handleSaveContactAddressLanguageInfo();

    if (isSaved) {
      router.push(PATHS.CONTACT.CONTACT_LIST);
    }

    return isSaved;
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
            stepLabels={CONTACT_FORM_STEP_LABELS}
            maxStep={stepLength}
          />
        </div>

        <Card className="max-w-4xl mx-auto">
          <CardContent className="space-y-4">
            <StepperSteps
              stepLength={stepLength}
              steps={[
                <FormProvider
                  {...contactDetailsForm}
                  key="contact-details-form"
                >
                  <ContactDetailsStep
                    contact={contact}
                    disabled={isSubmitting}
                  />
                </FormProvider>,
                <FormProvider {...contactInfoForm} key="contact-info-form">
                  <ContactInfoStep
                    contactId={contactId ?? ""}
                    disabled={isSubmitting}
                  />
                </FormProvider>,
                <FormProvider
                  {...contactEducationInfoForm}
                  key="contact-education-form"
                >
                  <ContactEducationStep
                    contactId={contactId ?? ""}
                    disabled={isSubmitting}
                  />
                </FormProvider>,
                <FormProvider
                  {...contactExperienceInfoForm}
                  key="contact-experience-form"
                >
                  <ContactExperienceStep
                    contactId={contactId ?? ""}
                    disabled={isSubmitting}
                  />
                </FormProvider>,
                <FormProvider
                  {...contactAddressLanguageInfoForm}
                  key="contact-address-language-form"
                >
                  <ContactAddressLanguageStep
                    contactId={contactId ?? ""}
                    disabled={isSubmitting}
                  />
                </FormProvider>,
              ]}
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
