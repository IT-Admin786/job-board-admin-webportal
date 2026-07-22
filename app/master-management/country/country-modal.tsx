import InputWithLabel from "@/components/common/InputWithLabel";
import { ModalHeader } from "@/components/common/modal-header";
import { Button } from "@/components/ui/button";

import { InputWithLabelVariant } from "@/lib/types/common";

interface CountryDetailsProps {
  onClose: () => void;
}

const CountryModal = ({ onClose }: CountryDetailsProps) => {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onClose();
  };

  return (
    <div className="w-full">
      <ModalHeader
        title="Add Country"
        subtitle="Create new country here. Click save when you're done."
      />
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 mt-6">
        <div className="flex flex-col gap-6">
          <div>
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
          </div>
          <div>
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
          </div>
          <div>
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
          </div>
          <div>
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
          </div>
          <div>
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
          </div>
          <div>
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
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end gap-3 mt-4 md:col-span-2">
            <Button
              type="button"
              onClick={onClose}
              className="w-1/2 text-sm flex items-center justify-center !bg-destructive !text-destructive-foreground hover:opacity-90 font-medium rounded-lg px-2 py-2.5 !text-center w-20"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="w-1/2 text-sm flex items-center justify-center !bg-primary !text-primary-foreground hover:opacity-90 font-medium rounded-lg px-1 py-2.5 !text-center w-30"
            >
              Save Changes
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
};

export { CountryModal };
