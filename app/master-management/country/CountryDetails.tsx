import { Button } from "@/components/common/Button";
import InputWithLabel from "@/components/common/InputWithLabel";

import { ButtonVariant } from "@/lib/types/common";

interface CountryDetailsProps {
  onClose: () => void;
}

const CountryDetails = ({ onClose }: CountryDetailsProps) => {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onClose();
  };

  return (
    <div className="w-full">
      <div className="tracking-tight mb-6">
        <h1 className="text-2xl font-bold">Add Country Details</h1>
        <p>Create new country here. Click save when you&apos;re done.</p>
      </div>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="flex flex-col gap-6">
          <div>
            <InputWithLabel
              label="Country Name"
              required
              className="grid grid-cols-6 gap-2 items-center justify-center"
              labelClassName="col-span-2 text-md font-semibold"
              inputClassName="col-span-4 border-input bg-transparent p-4 focus:!outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:border-primary w-full"
            />
          </div>
          <div>
            <InputWithLabel
              label="Phone Code"
              required
              className="grid grid-cols-6 gap-2 items-center justify-center"
              labelClassName="col-span-2 text-md font-semibold"
              inputClassName="col-span-4 border-input bg-transparent p-4 focus:!outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:border-primary w-full"
            />
          </div>
          <div>
            <InputWithLabel
              label="ISO2 Code"
              required
              className="grid grid-cols-6 gap-2 items-center justify-center"
              labelClassName="col-span-2 text-md font-semibold"
              inputClassName="col-span-4 border-input bg-transparent p-4 focus:!outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:border-primary w-full"
            />
          </div>
          <div>
            <InputWithLabel
              label="ISO3 Code"
              required
              className="grid grid-cols-6 gap-2 items-center justify-center"
              labelClassName="col-span-2 text-md font-semibold"
              inputClassName="col-span-4 border-input bg-transparent p-4 focus:!outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:border-primary w-full"
            />
          </div>
          <div>
            <InputWithLabel
              label="Currency Code"
              required
              className="grid grid-cols-6 gap-2 items-center justify-center"
              labelClassName="col-span-2 text-md font-semibold"
              inputClassName="col-span-4 border-input bg-transparent p-4 focus:!outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:border-primary w-full"
            />
          </div>
          <div>
            <InputWithLabel
              label="Time Zone"
              required
              className="grid grid-cols-6 gap-2 items-center justify-center"
              labelClassName="col-span-2 text-md font-semibold"
              inputClassName="col-span-4 border-input bg-transparent p-4 focus:!outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:border-primary w-full"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end gap-3 mt-4 md:col-span-2">
            <Button
              type="button"
              onClick={onClose}
              variant={ButtonVariant.PRIMARY}
              className="w-1/2 text-sm flex items-center justify-center !bg-destructive !text-destructive-foreground hover:opacity-90 font-medium rounded-lg px-2 py-2.5 !text-center w-20"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant={ButtonVariant.PRIMARY}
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

export default CountryDetails;
