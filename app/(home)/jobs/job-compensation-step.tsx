"use client";

import { Controller, useFormContext } from "react-hook-form";

import { SelectWithLabel } from "@/components/common";
import InputWithLabel from "@/components/common/input-with-label";
import { SwitchInput } from "@/components/common/switch-input";
import { FieldLegend } from "@/components/ui/field";

import {
  JOB_CONTRACT_TYPE_OPTIONS,
  JOB_PAYMENT_CYCLE_OPTIONS,
  JOB_SHOW_PAY_BY_OPTIONS,
} from "@/lib/constants/jobs-and-applications";
import { JobCompensation } from "@/lib/schemas/jobs-and-applications";
import {
  onlyPositiveFloat,
  onlyPositiveInteger,
} from "@/lib/utils/validation/number-validation";

export function JobCompensationStep() {
  const { control } = useFormContext<JobCompensation>();

  return (
    <>
      <FieldLegend>
        Job Compensation
        <p className="text-muted-foreground text-sm">
          What is the compensation for the job?
        </p>
      </FieldLegend>

      <Controller
        name="contractType"
        control={control}
        render={({ field, fieldState }) => {
          const option = JOB_CONTRACT_TYPE_OPTIONS.find(
            (option) => option.value === field.value,
          );
          return (
            <SelectWithLabel
              label="Contract Type"
              placeholder="Select contract type"
              emptyText="No Contract Types Found"
              comboboxProps={{
                autoComplete: "off",
                items: JOB_CONTRACT_TYPE_OPTIONS,
                onValueChange: (option) => {
                  field.onChange(option?.value);
                },
                value: option || null,
              }}
              containerClassName="lg:col-span-6"
              error={fieldState.error?.message}
            />
          );
        }}
      />

      <Controller
        name="paymentCycle"
        control={control}
        render={({ field, fieldState }) => {
          const option = JOB_PAYMENT_CYCLE_OPTIONS.find(
            (option) => option.value === field.value,
          );
          return (
            <SelectWithLabel
              label="Payment Cycle"
              placeholder="Select payment cycle"
              emptyText="No Payment Cycles Found"
              comboboxProps={{
                autoComplete: "off",
                items: JOB_PAYMENT_CYCLE_OPTIONS,
                onValueChange: (option) => {
                  field.onChange(option?.value);
                },
                value: option || null,
              }}
              containerClassName="lg:col-span-6"
              error={fieldState.error?.message}
            />
          );
        }}
      />

      <Controller
        name="minPay"
        control={control}
        render={({ field, fieldState }) => (
          <InputWithLabel
            label="Minimum Pay"
            containerClassName="lg:col-span-6"
            inputProps={{
              ...field,
              value: (field.value as number | null | undefined) ?? "",
              type: "number",
              placeholder: "e.g. 40000",
              autoComplete: "off",
              onKeyDown: onlyPositiveFloat,
            }}
            error={fieldState.error?.message}
          />
        )}
      />

      <Controller
        name="maxPay"
        control={control}
        render={({ field, fieldState }) => (
          <InputWithLabel
            label="Maximum Pay"
            containerClassName="lg:col-span-6"
            inputProps={{
              ...field,
              value: (field.value as number | null | undefined) ?? "",
              type: "number",
              placeholder: "e.g. 60000",
              autoComplete: "off",
              onKeyDown: onlyPositiveFloat,
            }}
            error={fieldState.error?.message}
          />
        )}
      />

      <Controller
        name="showPayBy"
        control={control}
        render={({ field, fieldState }) => {
          const option = JOB_SHOW_PAY_BY_OPTIONS.find(
            (option) => option.value === field.value,
          );
          return (
            <SelectWithLabel
              label="Display Pay As"
              placeholder="Select display option"
              emptyText="No Display Pay Options Found"
              comboboxProps={{
                autoComplete: "off",
                items: JOB_SHOW_PAY_BY_OPTIONS,
                onValueChange: (option) => {
                  field.onChange(option?.value);
                },
                value: option || null,
              }}
              containerClassName="lg:col-span-6"
              error={fieldState.error?.message}
            />
          );
        }}
      />

      <Controller
        name="expectedHours"
        control={control}
        render={({ field, fieldState }) => (
          <InputWithLabel
            label="Expected Hours"
            containerClassName="lg:col-span-6"
            inputProps={{
              ...field,
              type: "number",
              value: field.value as number | undefined | null,
              placeholder: "e.g. 40",
              autoComplete: "off",
              onKeyDown: onlyPositiveInteger,
            }}
            error={fieldState.error?.message}
          />
        )}
      />

      <Controller
        name="doNotDisclosePay"
        control={control}
        render={({ field, fieldState }) => (
          <SwitchInput
            orientation="horizontal"
            className="lg:col-span-6"
            label="Do Not Disclose Pay"
            checked={field.value ?? false}
            onCheckedChange={field.onChange}
            error={fieldState.error?.message}
          />
        )}
      />
    </>
  );
}
