import { cn } from "@/lib/utils";

export function Divider({ className }: React.ComponentProps<"div">) {
  return <div className={cn("h-px bg-border my-4", className)} />;
}
