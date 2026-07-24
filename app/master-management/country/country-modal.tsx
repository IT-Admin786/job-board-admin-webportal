import InputWithLabel from "@/components/common/input-with-label";
import { Modal } from "@/components/common/modal";
import { ModalHeader } from "@/components/common/modal-header";
import { Button } from "@/components/ui/button";

import { InputWithLabelVariant } from "@/lib/types/common";

interface CountryDetailsProps {
  isOpen: boolean;
  onClose: () => void;
}

const CountryModal = ({ isOpen, onClose }: CountryDetailsProps) => {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="w-full">
        <ModalHeader
          title="Add Country"
          subtitle="Create new country here. Click save when you're done."
        />
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 mt-6">
          <div className="flex flex-col gap-6">
            <InputWithLabel
              labelProps={{
                children: "Country Name",
                required: true,
              }}
              inputProps={{
                required: true,
              }}
              variant={InputWithLabelVariant.ROW}
            />
            <InputWithLabel
              labelProps={{
                children: "Phone Code",
                required: true,
              }}
              inputProps={{
                required: true,
              }}
              variant={InputWithLabelVariant.ROW}
            />

            <InputWithLabel
              labelProps={{
                children: "ISO2 Code",
                required: true,
              }}
              inputProps={{
                required: true,
              }}
              variant={InputWithLabelVariant.ROW}
            />

            <InputWithLabel
              labelProps={{
                children: "ISO3 Code",
                required: true,
              }}
              inputProps={{
                required: true,
              }}
              variant={InputWithLabelVariant.ROW}
            />

            <InputWithLabel
              labelProps={{
                children: "Currency Code",
                required: true,
              }}
              inputProps={{
                required: true,
              }}
              variant={InputWithLabelVariant.ROW}
            />

            <InputWithLabel
              labelProps={{
                children: "Time Zone",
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
      </div>
    </Modal>
  );
};

export { CountryModal };
