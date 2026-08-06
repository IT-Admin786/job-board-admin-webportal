import { Field, FieldError } from "@/components/ui/field";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

type CommonRadioOption = {
  title: string;
  value: string;
};

type CommonRadioProps = {
  title: string;
  value?: string;
  onValueChange: (value: string) => void;
  options: CommonRadioOption[];
  error?: string;
};

export function CommonRadio({
  title,
  value,
  onValueChange,
  options,
  error,
}: CommonRadioProps) {
  return (
    <Field>
      <Label>{title}</Label>
      <RadioGroup
        value={value}
        onValueChange={onValueChange}
        className="flex items-center gap-4 w-auto"
      >
        {options.map(({ title, value }) => {
          return (
            <div className="flex items-center gap-2" key={`${title}-${value}`}>
              <Label htmlFor={value} className="text-muted-foreground">
                {title}
              </Label>
              <RadioGroupItem value={value} id={value} />
            </div>
          );
        })}
        {error && <FieldError>{error}</FieldError>}
      </RadioGroup>
    </Field>
  );
}
