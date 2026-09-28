import { Spinner } from "@/components/ui/spinner";

export function PageLoader() {
  return (
    <div className="py-2 w-full h-screen flex justify-center items-center gap-2 flex-col">
      <Spinner className="size-10" />
      Loading
    </div>
  );
}
