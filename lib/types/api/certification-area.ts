import { CertificationAreaFormValues } from "@/lib/schemas/master-management/certification-area";

export type CertificationAreaPutPayload = {
  certificationAreaId: string;
  certificationArea: Partial<CertificationAreaFormValues>;
};
