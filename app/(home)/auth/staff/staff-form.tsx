"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

import InputWithLabel from "@/components/common/input-with-label";
import { PageHeading } from "@/components/common/page-heading";
import { PasswordInputField } from "@/components/common/password-input-field";
import { SelectWithLabel } from "@/components/common/select-with-label";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { FieldLegend, FieldSet } from "@/components/ui/field";
import { Switch } from "@/components/ui/switch";

import { getStaffRoles } from "@/lib/api/auth/staff-roles";
import { createStaff, updateStaff } from "@/lib/api/auth/staffs";
import { DEFAULT_API_ERROR_MESSAGE, PATHS } from "@/lib/constants";
import {
  ApiStaff,
  createStaffSchema,
  Staff,
  staffDefaultValues,
  staffSchema,
} from "@/lib/schemas/auth/staff";
import { getApiMessage } from "@/lib/utils";

interface StaffFormProps {
  defaultValues?: ApiStaff;
}

export function StaffForm({ defaultValues }: StaffFormProps) {
  const isEdit = defaultValues !== undefined;
  const operation = isEdit ? "Update" : "Create";
  const router = useRouter();

  const {
    handleSubmit,
    control,
    reset,
    formState: { isSubmitting },
  } = useForm<Staff>({
    resolver: zodResolver(isEdit ? staffSchema : createStaffSchema),
    defaultValues: defaultValues ?? staffDefaultValues,
  });

  const { data: staffRolesResponse, isLoading: isLoadingStaffRoles } = useQuery(
    {
      queryKey: ["staff-roles-for-select"],
      queryFn: () => getStaffRoles({}),
    },
  );
  const staffRoles = staffRolesResponse?.data ?? [];

  const { mutateAsync: createStaffMutation } = useMutation({
    mutationFn: createStaff,
  });

  const { mutateAsync: updateStaffMutation } = useMutation({
    mutationFn: updateStaff,
  });

  const onSubmit = async (payload: Staff) => {
    let success = false;
    let message = DEFAULT_API_ERROR_MESSAGE;
    const isActive = payload.deactivated;

    if (payload.deactivated !== undefined) {
      payload.deactivated = !isActive;
    }

    if (isEdit) {
      const response = await updateStaffMutation({
        staffId: defaultValues.staffId,
        staff: payload,
      });
      success = response.success;
      message = getApiMessage(response);
    } else {
      const response = await createStaffMutation(payload);
      success = response.success;
      message = getApiMessage(response);
    }

    if (success) {
      toast.success(message);
      router.push(PATHS.AUTH.STAFF_LIST);
    } else {
      toast.error(message);
    }
  };

  useEffect(() => {
    if (isEdit) {
      reset({
        ...defaultValues,
        deactivated: !Boolean(defaultValues.deactivatedAt),
      });
    }
  }, [defaultValues, isEdit, reset]);

  return (
    <div className="space-y-4">
      <div>
        <PageHeading>{operation} Staff</PageHeading>
        <div className="text-muted-foreground">
          {operation} {!isEdit ? "a new" : ""} staff member here.
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        <Card className="w-6/10 mx-auto">
          <CardContent className="space-y-6">
            <FieldSet>
              <FieldLegend className="flex items-center gap-2 w-full justify-between">
                Staff Details
                <Controller
                  name="deactivated"
                  control={control}
                  render={({ field }) => (
                    <Switch
                      className="w-auto"
                      disabled={isSubmitting}
                      checked={field.value ?? undefined}
                      onCheckedChange={field.onChange}
                    />
                  )}
                />
              </FieldLegend>

              <Controller
                name="firstName"
                control={control}
                render={({ field, fieldState }) => (
                  <InputWithLabel
                    label="First Name"
                    inputProps={{
                      ...field,
                      placeholder: "e.g. John",
                      autoComplete: "off",
                      disabled: isSubmitting,
                    }}
                    required
                    containerClassName="md:col-span-4"
                    error={fieldState.error?.message}
                  />
                )}
              />

              <Controller
                name="lastName"
                control={control}
                render={({ field, fieldState }) => (
                  <InputWithLabel
                    label="Last Name"
                    inputProps={{
                      ...field,
                      value: field.value ?? "",
                      placeholder: "e.g. Doe",
                      autoComplete: "off",
                      disabled: isSubmitting,
                    }}
                    containerClassName="md:col-span-4"
                    error={fieldState.error?.message}
                  />
                )}
              />

              <Controller
                name="email"
                control={control}
                render={({ field, fieldState }) => (
                  <InputWithLabel
                    label="Email"
                    inputProps={{
                      ...field,
                      type: "email",
                      placeholder: "e.g. john@example.com",
                      autoComplete: "off",
                      disabled: isSubmitting,
                    }}
                    required
                    containerClassName="md:col-span-4"
                    error={fieldState.error?.message}
                  />
                )}
              />

              {!isEdit && (
                <Controller
                  name="password"
                  control={control}
                  render={({ field, fieldState }) => (
                    <PasswordInputField
                      label="Password"
                      inputProps={{
                        ...field,
                        placeholder: "e.g. S3curePass!",
                        autoComplete: "new-password",
                        disabled: isSubmitting,
                      }}
                      required
                      containerClassName="md:col-span-4"
                      error={fieldState.error?.message}
                    />
                  )}
                />
              )}

              <Controller
                name="staffRoleId"
                control={control}
                render={({ field, fieldState }) => {
                  const selectedStaffRole = staffRoles.find(
                    (staffRole) => staffRole.staffRoleId === field.value,
                  );

                  return (
                    <SelectWithLabel
                      label="Role"
                      containerClassName="md:col-span-4"
                      error={fieldState.error?.message}
                      isLoading={isLoadingStaffRoles}
                      placeholder="Select role"
                      required
                      comboboxProps={{
                        value: selectedStaffRole
                          ? {
                              value: selectedStaffRole.staffRoleId,
                              label: selectedStaffRole.name,
                            }
                          : null,
                        onValueChange: (option) => {
                          field.onChange(
                            option ? String(option.value) : undefined,
                          );
                        },
                        items: staffRoles.map((staffRole) => ({
                          value: staffRole.staffRoleId,
                          label: staffRole.name,
                        })),
                      }}
                    />
                  );
                }}
              />

              <Controller
                name="profileUrl"
                control={control}
                render={({ field, fieldState }) => (
                  <InputWithLabel
                    label="Profile URL"
                    inputProps={{
                      ...field,
                      value: field.value ?? "",
                      type: "url",
                      placeholder: "https://example.com/image-url",
                      autoComplete: "off",
                      disabled: isSubmitting,
                    }}
                    required
                    containerClassName="md:col-span-4"
                    error={fieldState.error?.message}
                  />
                )}
              />
            </FieldSet>

            <div className="flex justify-end gap-2">
              <Button
                type="button"
                variant="outline"
                disabled={isSubmitting}
                onClick={() => router.push(PATHS.AUTH.STAFF_LIST)}
              >
                Cancel
              </Button>
              <Button type="submit" loading={isSubmitting}>
                {operation}
              </Button>
            </div>
          </CardContent>
        </Card>
      </form>
    </div>
  );
}
