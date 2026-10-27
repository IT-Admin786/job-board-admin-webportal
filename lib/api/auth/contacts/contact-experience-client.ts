import {
  combineSyncResults,
  SyncGroupResult,
  syncList,
} from "@/lib/api/common";
import {
  ContactEmploymentHistoryRow,
  ContactExperienceInfo,
  ContactReferenceRow,
  toContactEmploymentHistoryRow,
  toContactReferenceRow,
} from "@/lib/schemas/auth/contact";
import { contactEmploymentHistoryApiDataSchema } from "@/lib/schemas/auth/contact-employment-history";
import { contactReferenceApiDataSchema } from "@/lib/schemas/auth/contact-reference";
import { AllFields } from "@/lib/types";
import { RequestMethod } from "@/lib/types/api";
import { SyncContactStepPayload } from "@/lib/types/api/contact";
import { handleApiError } from "@/lib/utils";
import { api } from "@/lib/utils/api/requests";

export const toContactEmploymentHistoryPayload = (
  employment: ContactEmploymentHistoryRow,
): AllFields<ContactEmploymentHistoryRow, "contactId"> => ({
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
});

export const toContactReferencePayload = (
  reference: ContactReferenceRow,
): AllFields<ContactReferenceRow, "contactId"> => ({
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
});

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
        employmentHistories: employmentHistories.map(
          toContactEmploymentHistoryPayload,
        ),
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
        references: references.map(toContactReferencePayload),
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
  saved,
  current,
}: SyncContactStepPayload<ContactExperienceInfo>): Promise<
  SyncGroupResult<ContactExperienceInfo>
> {
  const [employmentHistories, references] = await Promise.all([
    syncList({
      saved: saved.employmentHistories,
      current: current.employmentHistories,
      getId: (item) => item.contactEmploymentHistoryId ?? undefined,
      toPayload: toContactEmploymentHistoryPayload,
      upsertMany: (items) => upsertEmploymentHistories(contactId, items),
      deleteMany: (ids) => deleteEmploymentHistories(contactId, ids),
    }),
    syncList({
      saved: saved.references,
      current: current.references,
      getId: (item) => item.contactReferenceId ?? undefined,
      toPayload: toContactReferencePayload,
      upsertMany: (items) => upsertReferences(contactId, items),
      deleteMany: (ids) => deleteReferences(contactId, ids),
    }),
  ]);

  return combineSyncResults({ employmentHistories, references });
}
