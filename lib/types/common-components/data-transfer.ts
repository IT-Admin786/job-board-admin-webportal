import { DataTransferType } from "@/lib/constants/data-transfer";
import { ModalPropsWithoutChildren } from "@/lib/types";

export interface ImportModalProps extends ModalPropsWithoutChildren {
  type: DataTransferType;
  title?: string;
  description?: React.ReactNode;
  onImported?: () => void;
}
