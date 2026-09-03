import { CertificationAreaTypeFormValues } from "@/lib/schemas/master-management/certification-area-type";

export type CertificationAreaTypePutPayload = {
  certificationAreaTypeId: string;
  certificationAreaType: Partial<CertificationAreaTypeFormValues>;
};
