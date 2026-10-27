import {
  combineSyncResults,
  SyncGroupResult,
  syncList,
} from "@/lib/api/common";
import {
  ContactCertificationRow,
  ContactEducationInfo,
  ContactEducationRow,
  toContactCertificationRow,
  toContactEducationRow,
} from "@/lib/schemas/auth/contact";
import { contactCertificationApiDataSchema } from "@/lib/schemas/auth/contact-certification";
import { contactEducationApiDataSchema } from "@/lib/schemas/auth/contact-education";
import { AllFields } from "@/lib/types";
import { RequestMethod } from "@/lib/types/api";
import { SyncContactStepPayload } from "@/lib/types/api/contact";
import { handleApiError } from "@/lib/utils";
import { api } from "@/lib/utils/api/requests";

export const toContactEducationPayload = (
  education: ContactEducationRow,
): AllFields<ContactEducationRow, "contactId" | "typeOfSchool"> => ({
  contactEducationId: education.contactEducationId,
  educationLevel: education.educationLevel,
  nameOfSchool: education.nameOfSchool,
  typeOfSchoolId: education.typeOfSchoolId,
  degree: education.degree,
  gpa: education.gpa,
  address: education.address,
  state: education.state,
  graduationDate: education.graduationDate,
  isCurrentlyPersuing: education.isCurrentlyPersuing,
});

export const toContactCertificationPayload = (
  certification: ContactCertificationRow,
): AllFields<ContactCertificationRow, "contactId" | "certificationArea"> => ({
  contactCertificationId: certification.contactCertificationId,
  certificationAreaId: certification.certificationAreaId,
  certificateId: certification.certificateId,
  issueDate: certification.issueDate,
  expirationDate: certification.doesNotExpire
    ? null
    : certification.expirationDate,
  doesNotExpire: certification.doesNotExpire,
  address: certification.address,
});

export async function upsertEducations(
  contactId: string,
  educations: ContactEducationRow[],
): Promise<ApiResponse<ContactEducationRow[]>> {
  try {
    const response = await api({
      path: "/contact-educations/bulk",
      method: RequestMethod.PUT,
      body: {
        contactId,
        educations: educations.map(toContactEducationPayload),
      },
    });

    return {
      ...response,
      data: response?.data
        ? contactEducationApiDataSchema
            .parse(response.data)
            .map(toContactEducationRow)
        : undefined,
    };
  } catch (e) {
    return handleApiError(e);
  }
}

export async function deleteEducations(
  contactId: string,
  contactEducationIds: string[],
): Promise<ApiResponse> {
  try {
    return await api({
      path: "/contact-educations/bulk",
      method: RequestMethod.DELETE,
      body: { contactId, contactEducationIds },
    });
  } catch (e) {
    return handleApiError(e);
  }
}

export async function upsertCertifications(
  contactId: string,
  certifications: ContactCertificationRow[],
): Promise<ApiResponse<ContactCertificationRow[]>> {
  try {
    const response = await api({
      path: "/contact-certifications/bulk",
      method: RequestMethod.PUT,
      body: {
        contactId,
        certifications: certifications.map(toContactCertificationPayload),
      },
    });

    return {
      ...response,
      data: response?.data
        ? contactCertificationApiDataSchema
            .parse(response.data)
            .map(toContactCertificationRow)
        : undefined,
    };
  } catch (e) {
    return handleApiError(e);
  }
}

export async function deleteCertifications(
  contactId: string,
  contactCertificationIds: string[],
): Promise<ApiResponse> {
  try {
    return await api({
      path: "/contact-certifications/bulk",
      method: RequestMethod.DELETE,
      body: { contactId, contactCertificationIds },
    });
  } catch (e) {
    return handleApiError(e);
  }
}

export async function syncContactEducationInfo({
  contactId,
  saved,
  current,
}: SyncContactStepPayload<ContactEducationInfo>): Promise<
  SyncGroupResult<ContactEducationInfo>
> {
  const [educations, certifications] = await Promise.all([
    syncList({
      saved: saved.educations,
      current: current.educations,
      getId: (item) => item.contactEducationId ?? undefined,
      toPayload: toContactEducationPayload,
      upsertMany: (items) => upsertEducations(contactId, items),
      deleteMany: (ids) => deleteEducations(contactId, ids),
    }),
    syncList({
      saved: saved.certifications,
      current: current.certifications,
      getId: (item) => item.contactCertificationId ?? undefined,
      toPayload: toContactCertificationPayload,
      upsertMany: (items) => upsertCertifications(contactId, items),
      deleteMany: (ids) => deleteCertifications(contactId, ids),
    }),
  ]);

  return combineSyncResults({ educations, certifications });
}
