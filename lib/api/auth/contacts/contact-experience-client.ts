import { ListSnapshot, syncList } from "@/lib/api/common";
import {
  ContactEmploymentHistoryRow,
  ContactReferenceRow,
  toContactEmploymentHistoryRow,
  toContactReferenceRow,
} from "@/lib/schemas/auth/contact";
import { contactEmploymentHistoryApiDataSchema } from "@/lib/schemas/auth/contact-employment-history";
import { contactReferenceApiDataSchema } from "@/lib/schemas/auth/contact-reference";
import { RequestMethod } from "@/lib/types/api";
import { handleApiError } from "@/lib/utils";
import { api } from "@/lib/utils/api/requests";

export interface SyncContactExperienceInfoPayload {
  contactId: string;
  employmentHistories: ListSnapshot<ContactEmploymentHistoryRow>;
  references: ListSnapshot<ContactReferenceRow>;
}

export interface SyncContactExperienceInfoResult {
  employmentHistories: ListSnapshot<ContactEmploymentHistoryRow>;
  references: ListSnapshot<ContactReferenceRow>;
  errors: string[];
}

export async function upsertEmploymentHistories(
  contactId: string,
  employmentHistories: ContactEmploymentHistoryRow[],
): Promise<ApiResponse<ContactEmploymentHistoryRow[]>> {
  try {
    const response = await api({
      path: "/contact-employment-histories/bulk",
      method: RequestMethod.PUT,
      body: {
        contactId,
        employmentHistories: employmentHistories.map((employment) => ({
          contactEmploymentHistoryId: employment.contactEmploymentHistoryId,
          schoolId: employment.schoolId,
          schoolName: employment.schoolName,
          title: employment.title,
          fromDate: employment.fromDate,
          toDate: employment.currentlyWorking ? null : employment.toDate,
          currentlyWorking: employment.currentlyWorking,
          canContactEmployer: employment.canContactEmployer,
          employerName: employment.employerName,
          employerEmail: employment.employerEmail,
          employerMobile: employment.employerMobile,
          employerAddressLine1: employment.employerAddressLine1,
          employerAddressLine2: employment.employerAddressLine2,
          employerCity: employment.employerCity,
          employerState: employment.employerState,
          employerZipcode: employment.employerZipcode,
          supervisorName: employment.supervisorName,
          supervisorEmail: employment.supervisorEmail,
          supervisorMobile: employment.supervisorMobile,
          reasonForLeaving: employment.reasonForLeaving,
          description: employment.description,
        })),
      },
    });

    return {
      ...response,
      data: response?.data
        ? contactEmploymentHistoryApiDataSchema
            .parse(response.data)
            .map(toContactEmploymentHistoryRow)
        : undefined,
    };
  } catch (e) {
    return handleApiError(e);
  }
}

export async function deleteEmploymentHistories(
  contactId: string,
  contactEmploymentHistoryIds: string[],
): Promise<ApiResponse> {
  try {
    return await api({
      path: "/contact-employment-histories/bulk",
      method: RequestMethod.DELETE,
      body: { contactId, contactEmploymentHistoryIds },
    });
  } catch (e) {
    return handleApiError(e);
  }
}

export async function upsertReferences(
  contactId: string,
  references: ContactReferenceRow[],
): Promise<ApiResponse<ContactReferenceRow[]>> {
  try {
    const response = await api({
      path: "/contact-references/bulk",
      method: RequestMethod.PUT,
      body: {
        contactId,
        references: references.map((reference) => ({
          contactReferenceId: reference.contactReferenceId,
          firstName: reference.firstName,
          lastName: reference.lastName,
          title: reference.title,
          relationship: reference.relationship,
          email: reference.email,
          mobile: reference.mobile,
          fromDate: reference.fromDate,
          toDate: reference.toDate,
          referenceLetter: reference.referenceLetter,
          label: reference.label,
          addressLine1: reference.addressLine1,
          addressLine2: reference.addressLine2,
          city: reference.city,
          state: reference.state,
          stateCode: reference.stateCode,
          country: reference.country,
          // country_code is NOT NULL, so an empty one is left out
          // and the backend keeps its value or default.
          countryCode: reference.countryCode || undefined,
          zipCode: reference.zipCode,
          latitude: reference.latitude ?? undefined,
          longitude: reference.longitude ?? undefined,
        })),
      },
    });

    return {
      ...response,
      data: response?.data
        ? contactReferenceApiDataSchema
            .parse(response.data)
            .map(toContactReferenceRow)
        : undefined,
    };
  } catch (e) {
    return handleApiError(e);
  }
}

export async function deleteReferences(
  contactId: string,
  contactReferenceIds: string[],
): Promise<ApiResponse> {
  try {
    return await api({
      path: "/contact-references/bulk",
      method: RequestMethod.DELETE,
      body: { contactId, contactReferenceIds },
    });
  } catch (e) {
    return handleApiError(e);
  }
}

export async function syncContactExperienceInfo({
  contactId,
  employmentHistories,
  references,
}: SyncContactExperienceInfoPayload): Promise<SyncContactExperienceInfoResult> {
  const [employmentResult, referenceResult] = await Promise.all([
    syncList<ContactEmploymentHistoryRow>({
      ...employmentHistories,
      getId: (item) => item.contactEmploymentHistoryId ?? undefined,
      isChanged: (saved, current) =>
        saved.schoolId !== current.schoolId ||
        saved.schoolName !== current.schoolName ||
        saved.title !== current.title ||
        saved.fromDate !== current.fromDate ||
        saved.toDate !== current.toDate ||
        saved.currentlyWorking !== current.currentlyWorking ||
        saved.canContactEmployer !== current.canContactEmployer ||
        saved.employerName !== current.employerName ||
        saved.employerEmail !== current.employerEmail ||
        saved.employerMobile !== current.employerMobile ||
        saved.employerAddressLine1 !== current.employerAddressLine1 ||
        saved.employerAddressLine2 !== current.employerAddressLine2 ||
        saved.employerCity !== current.employerCity ||
        saved.employerState !== current.employerState ||
        saved.employerZipcode !== current.employerZipcode ||
        saved.supervisorName !== current.supervisorName ||
        saved.supervisorEmail !== current.supervisorEmail ||
        saved.supervisorMobile !== current.supervisorMobile ||
        saved.reasonForLeaving !== current.reasonForLeaving ||
        saved.description !== current.description,
      upsertMany: (items) => upsertEmploymentHistories(contactId, items),
      deleteMany: (ids) => deleteEmploymentHistories(contactId, ids),
    }),
    syncList<ContactReferenceRow>({
      ...references,
      getId: (item) => item.contactReferenceId ?? undefined,
      isChanged: (saved, current) =>
        saved.firstName !== current.firstName ||
        saved.lastName !== current.lastName ||
        saved.title !== current.title ||
        saved.relationship !== current.relationship ||
        saved.email !== current.email ||
        saved.mobile !== current.mobile ||
        saved.fromDate !== current.fromDate ||
        saved.toDate !== current.toDate ||
        saved.referenceLetter !== current.referenceLetter ||
        saved.label !== current.label ||
        saved.addressLine1 !== current.addressLine1 ||
        saved.addressLine2 !== current.addressLine2 ||
        saved.city !== current.city ||
        saved.state !== current.state ||
        saved.stateCode !== current.stateCode ||
        saved.country !== current.country ||
        saved.countryCode !== current.countryCode ||
        saved.zipCode !== current.zipCode ||
        saved.latitude !== current.latitude ||
        saved.longitude !== current.longitude,
      upsertMany: (items) => upsertReferences(contactId, items),
      deleteMany: (ids) => deleteReferences(contactId, ids),
    }),
  ]);

  return {
    employmentHistories: {
      saved: employmentResult.saved,
      current: employmentResult.current,
    },
    references: {
      saved: referenceResult.saved,
      current: referenceResult.current,
    },
    errors: [...employmentResult.errors, ...referenceResult.errors],
  };
}
