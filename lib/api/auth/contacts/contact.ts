"use server";

import { CONTACT_RELATED_LIST_LIMIT } from "@/lib/constants/contact";
import {
  ApiContact,
  contactApiDataSchema,
  contactApiSchema,
} from "@/lib/schemas/auth/contact";
import {
  ApiContactAddress,
  contactAddressApiDataSchema,
} from "@/lib/schemas/auth/contact-address";
import {
  ApiContactCertification,
  contactCertificationApiDataSchema,
} from "@/lib/schemas/auth/contact-certification";
import {
  ApiContactEducation,
  contactEducationApiDataSchema,
} from "@/lib/schemas/auth/contact-education";
import {
  ApiContactEmploymentHistory,
  contactEmploymentHistoryApiDataSchema,
} from "@/lib/schemas/auth/contact-employment-history";
import {
  ApiContactLanguage,
  contactLanguageApiDataSchema,
} from "@/lib/schemas/auth/contact-language";
import {
  ApiContactReference,
  contactReferenceApiDataSchema,
} from "@/lib/schemas/auth/contact-reference";
import { handleApiError } from "@/lib/utils";
import serverApi from "@/lib/utils/api/server-requests";

export async function getContacts(
  query: BaseApiQueryParams & { roleId?: string },
): Promise<ApiPaginationResponse<ApiContact[]>> {
  try {
    const response = await serverApi({ path: "/contacts", query });

    return {
      ...response,
      data: response?.data ? contactApiDataSchema.parse(response.data) : [],
    };
  } catch (e) {
    return handleApiError(e);
  }
}

export async function getContact(
  contactId: string,
): Promise<ApiResponse<ApiContact>> {
  try {
    const response = await serverApi({ path: `/contacts/${contactId}` });

    return {
      ...response,
      data: response?.data ? contactApiSchema.parse(response.data) : undefined,
    };
  } catch (e) {
    return handleApiError(e);
  }
}

export async function getContactEducations(
  contactId: string,
): Promise<ApiPaginationResponse<ApiContactEducation[]>> {
  try {
    const response = await serverApi({
      path: "/contact-educations",
      query: { contactId, limit: CONTACT_RELATED_LIST_LIMIT },
    });

    return {
      ...response,
      data: response?.data
        ? contactEducationApiDataSchema.parse(response.data)
        : [],
    };
  } catch (e) {
    return handleApiError(e);
  }
}

export async function getContactCertifications(
  contactId: string,
): Promise<ApiPaginationResponse<ApiContactCertification[]>> {
  try {
    const response = await serverApi({
      path: "/contact-certifications",
      query: { contactId, limit: CONTACT_RELATED_LIST_LIMIT },
    });

    return {
      ...response,
      data: response?.data
        ? contactCertificationApiDataSchema.parse(response.data)
        : [],
    };
  } catch (e) {
    return handleApiError(e);
  }
}

export async function getContactEmploymentHistories(
  contactId: string,
): Promise<ApiPaginationResponse<ApiContactEmploymentHistory[]>> {
  try {
    const response = await serverApi({
      path: "/contact-employment-histories",
      query: { contactId, limit: CONTACT_RELATED_LIST_LIMIT },
    });

    return {
      ...response,
      data: response?.data
        ? contactEmploymentHistoryApiDataSchema.parse(response.data)
        : [],
    };
  } catch (e) {
    return handleApiError(e);
  }
}

export async function getContactReferences(
  contactId: string,
): Promise<ApiPaginationResponse<ApiContactReference[]>> {
  try {
    const response = await serverApi({
      path: "/contact-references",
      query: { contactId, limit: CONTACT_RELATED_LIST_LIMIT },
    });

    return {
      ...response,
      data: response?.data
        ? contactReferenceApiDataSchema.parse(response.data)
        : [],
    };
  } catch (e) {
    return handleApiError(e);
  }
}

export async function getContactAddresses(
  contactId: string,
): Promise<ApiPaginationResponse<ApiContactAddress[]>> {
  try {
    const response = await serverApi({
      path: "/contact-addresses",
      query: { contactId, limit: CONTACT_RELATED_LIST_LIMIT },
    });

    return {
      ...response,
      data: response?.data
        ? contactAddressApiDataSchema.parse(response.data)
        : [],
    };
  } catch (e) {
    return handleApiError(e);
  }
}

export async function getContactLanguages(
  contactId: string,
): Promise<ApiPaginationResponse<ApiContactLanguage[]>> {
  try {
    const response = await serverApi({
      path: "/contact-languages",
      query: { contactId, limit: CONTACT_RELATED_LIST_LIMIT },
    });

    return {
      ...response,
      data: response?.data
        ? contactLanguageApiDataSchema.parse(response.data)
        : [],
    };
  } catch (e) {
    return handleApiError(e);
  }
}
