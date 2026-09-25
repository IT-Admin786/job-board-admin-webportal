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

import { PATHS } from "@/lib/constants";
import { clearAuth, useAppDispatch } from "@/lib/store";
import { logout } from "@/lib/utils/api";

export function LogoutButton() {
  const router = useRouter();
  const dispatch = useAppDispatch();

  const handleLogout = async () => {
    await logout();
    dispatch(clearAuth());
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
