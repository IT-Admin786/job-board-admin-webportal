import {
  ContactCertificationRow,
  ContactEducationInfo,
  ContactEducationRow,
  toContactCertificationRow,
  toContactEducationRow,
} from "@/lib/schemas/auth/contact";
import {
  contactCertificationApiDataSchema,
  contactCertificationSchema,
} from "@/lib/schemas/auth/contact-certification";
import {
  contactEducationApiDataSchema,
  contactEducationSchema,
} from "@/lib/schemas/auth/contact-education";
import { RequestMethod, SyncGroupResult } from "@/lib/types/api";
import { SyncContactStepPayload } from "@/lib/types/api/contact";
import { handleApiError } from "@/lib/utils";
import { combineSyncResults, syncList } from "@/lib/utils/api";
import { api } from "@/lib/utils/api/requests";

const contactEducationPayloadSchema = contactEducationSchema.omit({
  contactId: true,
  typeOfSchool: true,
});

const contactCertificationPayloadSchema = contactCertificationSchema.omit({
  contactId: true,
  certificationArea: true,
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
        educations: educations.map((education) =>
          contactEducationPayloadSchema.parse(education),
        ),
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
        certifications: certifications.map((certification) =>
          contactCertificationPayloadSchema.parse(certification),
        ),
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
      toPayload: (item) => contactEducationPayloadSchema.parse(item),
      upsertMany: (items) => upsertEducations(contactId, items),
      deleteMany: (ids) => deleteEducations(contactId, ids),
    }),
    syncList({
      saved: saved.certifications,
      current: current.certifications,
      getId: (item) => item.contactCertificationId ?? undefined,
      toPayload: (item) => contactCertificationPayloadSchema.parse(item),
      upsertMany: (items) => upsertCertifications(contactId, items),
      deleteMany: (ids) => deleteCertifications(contactId, ids),
    }),
  ]);

  return combineSyncResults({ educations, certifications });
}
