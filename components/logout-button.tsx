"use client";

import { LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

import { logoutStaff } from "@/lib/api/auth/logout";
import { PATHS } from "@/lib/constants";

export function LogoutButton() {
  const router = useRouter();

  const handleLogout = async () => {
    await logoutStaff();
    toast.success("Logged out successfully");
    router.push(PATHS.STAFF_AUTH.SIGN_IN);
  };

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label="Logout"
            onClick={handleLogout}
          >
            <LogOut className="size-4" />
          </Button>
        </TooltipTrigger>
        <TooltipContent>Logout</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
