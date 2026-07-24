import InputWithLabel from "@/components/common/input-with-label";
import { Modal } from "@/components/common/modal";
import { ModalHeader } from "@/components/common/modal-header";
import { Button } from "@/components/ui/button";
import { InputWithLabelVariant } from "@/lib/types/common";

interface StateDetailsProps {
  isOpen: boolean;
  onClose: () => void;
}

const StateModal = ({ isOpen, onClose }: StateDetailsProps) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="w-full">
        <ModalHeader
          title="Add State"
          subtitle="Create new state here. Click save when you're done."
        />
      </div>
      <form className="flex flex-col gap-4">
        <div className="flex flex-col gap-6">
          <InputWithLabel
            labelProps={{
              children: "State Name",
              required: true,
            }}
            inputProps={{
              required: true,
            }}
            variant={InputWithLabelVariant.ROW}
          />
          <InputWithLabel
            labelProps={{
              children: "State Code",
              required: true,
            }}
            inputProps={{
              required: true,
            }}
            variant={InputWithLabelVariant.ROW}
          />
          <InputWithLabel
            labelProps={{
              children: "Country ID",
              required: true,
            }}
            inputProps={{
              required: true,
            }}
            variant={InputWithLabelVariant.ROW}
          />
          {/* Action Buttons */}
          <div className="flex justify-end gap-3 mt-4 md:col-span-2">
            <Button
              type="button"
              onClick={onClose}
              className="w-1/2 text-sm flex items-center justify-center !bg-chart-2 !text-destructive-foreground hover:opacity-90 font-medium rounded-lg !text-center min-w-20 w-full md:w-auto dark:text-primary"
            >
              Save as Draft
            </Button>
            <Button
              type="submit"
              className="w-1/2 text-sm flex items-center justify-center !bg-primary !text-primary-foreground hover:opacity-90 font-medium rounded-lg !text-center min-w-20 w-full md:w-auto"
            >
              Save & Publish
            </Button>
          </div>
        </div>
      </form>
    </Modal>
  );
};

export { StateModal };
