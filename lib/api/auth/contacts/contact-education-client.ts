import { ListSnapshot, syncList } from "@/lib/api/common";
import {
  ContactCertificationRow,
  ContactEducationRow,
  toContactCertificationRow,
  toContactEducationRow,
} from "@/lib/schemas/auth/contact";
import { contactCertificationApiDataSchema } from "@/lib/schemas/auth/contact-certification";
import { contactEducationApiDataSchema } from "@/lib/schemas/auth/contact-education";
import { RequestMethod } from "@/lib/types/api";
import { handleApiError } from "@/lib/utils";
import { api } from "@/lib/utils/api/requests";

export interface SyncContactEducationInfoPayload {
  contactId: string;
  educations: ListSnapshot<ContactEducationRow>;
  certifications: ListSnapshot<ContactCertificationRow>;
}

export interface SyncContactEducationInfoResult {
  educations: ListSnapshot<ContactEducationRow>;
  certifications: ListSnapshot<ContactCertificationRow>;
  errors: string[];
}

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
        educations: educations.map((education) => ({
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
        })),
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
        certifications: certifications.map((certification) => ({
          contactCertificationId: certification.contactCertificationId,
          certificationAreaId: certification.certificationAreaId,
          certificateId: certification.certificateId,
          issueDate: certification.issueDate,
          expirationDate: certification.doesNotExpire
            ? null
            : certification.expirationDate,
          doesNotExpire: certification.doesNotExpire,
          address: certification.address,
        })),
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
  educations,
  certifications,
}: SyncContactEducationInfoPayload): Promise<SyncContactEducationInfoResult> {
  const [educationResult, certificationResult] = await Promise.all([
    syncList<ContactEducationRow>({
      ...educations,
      getId: (item) => item.contactEducationId ?? undefined,
      isChanged: (saved, current) =>
        saved.educationLevel !== current.educationLevel ||
        saved.nameOfSchool !== current.nameOfSchool ||
        saved.typeOfSchoolId !== current.typeOfSchoolId ||
        saved.degree !== current.degree ||
        saved.gpa !== current.gpa ||
        saved.address !== current.address ||
        saved.state !== current.state ||
        saved.graduationDate !== current.graduationDate ||
        saved.isCurrentlyPersuing !== current.isCurrentlyPersuing,
      upsertMany: (items) => upsertEducations(contactId, items),
      deleteMany: (ids) => deleteEducations(contactId, ids),
    }),
    syncList<ContactCertificationRow>({
      ...certifications,
      getId: (item) => item.contactCertificationId ?? undefined,
      isChanged: (saved, current) =>
        saved.certificationAreaId !== current.certificationAreaId ||
        saved.certificateId !== current.certificateId ||
        saved.issueDate !== current.issueDate ||
        saved.expirationDate !== current.expirationDate ||
        saved.doesNotExpire !== current.doesNotExpire ||
        saved.address !== current.address,
      upsertMany: (items) => upsertCertifications(contactId, items),
      deleteMany: (ids) => deleteCertifications(contactId, ids),
    }),
  ]);

  return {
    educations: {
      saved: educationResult.saved,
      current: educationResult.current,
    },
    certifications: {
      saved: certificationResult.saved,
      current: certificationResult.current,
    },
    errors: [...educationResult.errors, ...certificationResult.errors],
  };
}
