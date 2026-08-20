import { useRouter, useSearchParams } from "next/navigation";

export function useQueryParams<T extends Record<string, string>>() {
  const router = useRouter();
  const searchParams = useSearchParams();

  return {
    searchParams,
    setParams(params: T) {
      const query = new URLSearchParams(searchParams);

      Object.entries(params).forEach(([key, value]) => {
        if (value) {
          query.set(key, value);
        } else {
          query.delete(key);
        }
      });

      router.replace(`?${query.toString()}`);
    },
    removeParams(key: string) {
      const query = new URLSearchParams(searchParams);
      query.delete(key);

      router.replace(`?${query.toString()}`);
    },
  };
}
