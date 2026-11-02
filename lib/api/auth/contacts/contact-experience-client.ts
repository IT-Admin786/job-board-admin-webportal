import {
  ContactEmploymentHistoryRow,
  ContactExperienceInfo,
  ContactReferenceRow,
  toContactEmploymentHistoryRow,
  toContactReferenceRow,
} from "@/lib/schemas/auth/contact";
import {
  contactEmploymentHistoryApiDataSchema,
  contactEmploymentHistorySchema,
} from "@/lib/schemas/auth/contact-employment-history";
import {
  contactReferenceApiDataSchema,
  contactReferenceSchema,
} from "@/lib/schemas/auth/contact-reference";
import { RequestMethod, SyncGroupResult } from "@/lib/types/api";
import { SyncContactStepPayload } from "@/lib/types/api/contact";
import { handleApiError } from "@/lib/utils";
import { combineSyncResults, syncList } from "@/lib/utils/api";
import { api } from "@/lib/utils/api/requests";

const contactEmploymentHistoryPayloadSchema =
  contactEmploymentHistorySchema.omit({ contactId: true });
const contactReferencePayloadSchema = contactReferenceSchema.omit({
  contactId: true,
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
        employmentHistories: employmentHistories.map((history) =>
          contactEmploymentHistoryPayloadSchema.parse(history),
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
        references: references.map((reference) =>
          contactReferencePayloadSchema.parse(reference),
        ),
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
      toPayload: (item) => contactEmploymentHistoryPayloadSchema.parse(item),
      upsertMany: (items) => upsertEmploymentHistories(contactId, items),
      deleteMany: (ids) => deleteEmploymentHistories(contactId, ids),
    }),
    syncList({
      saved: saved.references,
      current: current.references,
      getId: (item) => item.contactReferenceId ?? undefined,
      toPayload: (item) => contactReferencePayloadSchema.parse(item),
      upsertMany: (items) => upsertReferences(contactId, items),
      deleteMany: (ids) => deleteReferences(contactId, ids),
    }),
  ]);

  return combineSyncResults({ employmentHistories, references });
}
