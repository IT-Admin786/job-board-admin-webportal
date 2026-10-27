import {
  combineSyncResults,
  SyncGroupResult,
  syncList,
} from "@/lib/api/common";
import {
  ContactEmail,
  ContactInfo,
  ContactMobile,
  toContactEmail,
  toContactMobile,
} from "@/lib/schemas/auth/contact";
import { emailsApiDataSchema } from "@/lib/schemas/auth/emails";
import { mobilesApiDataSchema } from "@/lib/schemas/auth/mobile-numbers";
import { AllFields } from "@/lib/types";
import { RequestMethod } from "@/lib/types/api";
import { SyncContactStepPayload } from "@/lib/types/api/contact";
import { handleApiError } from "@/lib/utils";
import { api } from "@/lib/utils/api/requests";

export const toContactEmailPayload = ({
  emailId,
  email,
  emailType,
  verified,
}: ContactEmail): AllFields<ContactEmail, "contactId"> => ({
  emailId,
  email,
  emailType,
  verified,
});

export const toContactMobilePayload = ({
  mobileId,
  mobile,
  mobileType,
  verified,
}: ContactMobile): AllFields<ContactMobile, "contactId"> => ({
  mobileId,
  mobile,
  mobileType,
  verified,
});

export async function upsertEmails(
  contactId: string,
  emails: ContactEmail[],
): Promise<ApiResponse<ContactEmail[]>> {
  try {
    const response = await api({
      path: "/emails/bulk",
      method: RequestMethod.PUT,
      body: {
        contactId,
        emails: emails.map(toContactEmailPayload),
      },
    });

    return {
      ...response,
      data: response?.data
        ? emailsApiDataSchema
            .parse(response.data)
            .map((email) => toContactEmail(email, contactId))
        : undefined,
    };
  } catch (e) {
    return handleApiError(e);
  }
}

export async function deleteEmails(
  contactId: string,
  emailIds: string[],
): Promise<ApiResponse> {
  try {
    return await api({
      path: "/emails/bulk",
      method: RequestMethod.DELETE,
      body: { contactId, emailIds },
    });
  } catch (e) {
    return handleApiError(e);
  }
}

export async function upsertMobiles(
  contactId: string,
  mobiles: ContactMobile[],
): Promise<ApiResponse<ContactMobile[]>> {
  try {
    const response = await api({
      path: "/mobile-numbers/bulk",
      method: RequestMethod.PUT,
      body: {
        contactId,
        mobiles: mobiles.map(toContactMobilePayload),
      },
    });

    return {
      ...response,
      data: response?.data
        ? mobilesApiDataSchema
            .parse(response.data)
            .map((mobile) => toContactMobile(mobile, contactId))
        : undefined,
    };
  } catch (e) {
    return handleApiError(e);
  }
}

export async function deleteMobiles(
  contactId: string,
  mobileIds: string[],
): Promise<ApiResponse> {
  try {
    return await api({
      path: "/mobile-numbers/bulk",
      method: RequestMethod.DELETE,
      body: { contactId, mobileIds },
    });
  } catch (e) {
    return handleApiError(e);
  }
}

export async function syncContactInfo({
  contactId,
  saved,
  current,
}: SyncContactStepPayload<ContactInfo>): Promise<SyncGroupResult<ContactInfo>> {
  const [emails, mobiles] = await Promise.all([
    syncList({
      saved: saved.emails,
      current: current.emails,
      getId: (item) => item.emailId,
      toPayload: toContactEmailPayload,
      upsertMany: (items) => upsertEmails(contactId, items),
      deleteMany: (ids) => deleteEmails(contactId, ids),
    }),
    syncList({
      saved: saved.mobiles,
      current: current.mobiles,
      getId: (item) => item.mobileId,
      toPayload: toContactMobilePayload,
      upsertMany: (items) => upsertMobiles(contactId, items),
      deleteMany: (ids) => deleteMobiles(contactId, ids),
    }),
  ]);

  return combineSyncResults({ emails, mobiles });
}
