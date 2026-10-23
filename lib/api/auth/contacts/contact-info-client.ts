import { ListSnapshot, syncList } from "@/lib/api/common";
import { ContactEmail, ContactMobile } from "@/lib/schemas/auth/contact";
import { emailsApiDataSchema } from "@/lib/schemas/auth/emails";
import { mobilesApiDataSchema } from "@/lib/schemas/auth/mobile-numbers";
import { RequestMethod } from "@/lib/types/api";
import { handleApiError } from "@/lib/utils";
import { api } from "@/lib/utils/api/requests";

export interface SyncContactInfoPayload {
  contactId: string;
  emails: ListSnapshot<ContactEmail>;
  mobiles: ListSnapshot<ContactMobile>;
}

export interface SyncContactInfoResult {
  emails: ListSnapshot<ContactEmail>;
  mobiles: ListSnapshot<ContactMobile>;
  errors: string[];
}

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
        emails: emails.map(({ emailId, email, emailType, verified }) => ({
          emailId,
          email,
          emailType,
          verified,
        })),
      },
    });

    return {
      ...response,
      data: response?.data
        ? emailsApiDataSchema
            .parse(response.data)
            .map(({ emailId, email, emailType, verifiedAt }) => ({
              emailId,
              email,
              emailType,
              contactId,
              verified: Boolean(verifiedAt),
            }))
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
        mobiles: mobiles.map(({ mobileId, mobile, mobileType, verified }) => ({
          mobileId,
          mobile,
          mobileType,
          verified,
        })),
      },
    });

    return {
      ...response,
      data: response?.data
        ? mobilesApiDataSchema
            .parse(response.data)
            .map(({ mobileId, mobile, mobileType, verifiedAt }) => ({
              mobileId,
              mobile,
              mobileType,
              contactId,
              verified: Boolean(verifiedAt),
            }))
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
  emails,
  mobiles,
}: SyncContactInfoPayload): Promise<SyncContactInfoResult> {
  const [emailResult, mobileResult] = await Promise.all([
    syncList<ContactEmail>({
      ...emails,
      getId: (item) => item.emailId,
      isChanged: (saved, current) =>
        saved.email !== current.email ||
        saved.emailType !== current.emailType ||
        saved.verified !== current.verified,
      upsertMany: (items) => upsertEmails(contactId, items),
      deleteMany: (ids) => deleteEmails(contactId, ids),
    }),
    syncList<ContactMobile>({
      ...mobiles,
      getId: (item) => item.mobileId,
      isChanged: (saved, current) =>
        saved.mobile !== current.mobile ||
        saved.mobileType !== current.mobileType ||
        saved.verified !== current.verified,
      upsertMany: (items) => upsertMobiles(contactId, items),
      deleteMany: (ids) => deleteMobiles(contactId, ids),
    }),
  ]);

  return {
    emails: { saved: emailResult.saved, current: emailResult.current },
    mobiles: { saved: mobileResult.saved, current: mobileResult.current },
    errors: [...emailResult.errors, ...mobileResult.errors],
  };
}
