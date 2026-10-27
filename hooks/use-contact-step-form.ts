import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useRef } from "react";
import { DefaultValues, FieldValues, useForm } from "react-hook-form";
import { toast } from "sonner";
import z from "zod";

import { SyncGroupResult } from "@/lib/api/common";
import { SyncContactStepPayload } from "@/lib/types/api/contact";

interface UseContactStepFormOptions<T extends FieldValues> {
  contactId?: string;
  schema: z.ZodType<T, T>;
  defaultValues: T;
  savedValues?: T;
  sync: (payload: SyncContactStepPayload<T>) => Promise<SyncGroupResult<T>>;
  successMessage: string;
}

// A contact form step made of child lists (emails, educations, ...). Keeps the
// last saved values so saving only sends what was added, changed or removed.
export function useContactStepForm<T extends FieldValues>({
  contactId,
  schema,
  defaultValues,
  savedValues = defaultValues,
  sync,
  successMessage,
}: UseContactStepFormOptions<T>) {
  const form = useForm<T>({
    resolver: zodResolver(schema),
    defaultValues: defaultValues as DefaultValues<T>,
  });

  const savedValuesRef = useRef(savedValues);

  const { mutateAsync, isPending } = useMutation({ mutationFn: sync });

  const save = async () => {
    if (!contactId) {
      toast.error("Please complete step 1 first");
      return false;
    }

    const isValid = await form.trigger();
    if (!isValid) {
      return false;
    }

    const result = await mutateAsync({
      contactId,
      saved: savedValuesRef.current,
      current: schema.parse(form.getValues()),
    });

    savedValuesRef.current = result.saved;
    form.reset(result.current);

    if (result.errors.length > 0) {
      toast.error(result.errors[0]);
      return false;
    }

    toast.success(successMessage);
    return true;
  };

  return { form, save, isPending };
}
