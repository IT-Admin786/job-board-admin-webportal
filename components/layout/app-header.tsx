"use client";

import { usePathname } from "next/navigation";

import { ThemeToggle } from "@/components/common/theme-toggle";
import { LogoutButton } from "@/components/logout-button";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { SidebarTrigger } from "@/components/ui/sidebar";

import { PATH_LABELS, PATHS } from "@/lib/constants";
import {
  getPathLabelHeaderKeyFromPath,
  getPathLabelKeyFromPath,
} from "@/lib/utils";

export function AppHeader() {
  const pathname = usePathname();

  const firstLevelPath = PATH_LABELS[getPathLabelHeaderKeyFromPath(pathname)];
  const secondLevelPath = PATH_LABELS[getPathLabelKeyFromPath(pathname)];
  const isHome = pathname === PATHS.HOME;

  return (
    <div className="flex justify-between items-center w-full px-4 py-2">
      <div className="flex items-center gap-2">
        <SidebarTrigger />

        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href={PATHS.HOME}>Home</BreadcrumbLink>
            </BreadcrumbItem>
            {!isHome && (
              <>
                <BreadcrumbSeparator />

                <BreadcrumbItem>
                  <BreadcrumbPage>{firstLevelPath}</BreadcrumbPage>
                </BreadcrumbItem>

                <BreadcrumbSeparator />

                <BreadcrumbItem>
                  <BreadcrumbPage>{secondLevelPath}</BreadcrumbPage>
                </BreadcrumbItem>
              </>
            )}
          </BreadcrumbList>
        </Breadcrumb>
      </div>
      <div className="flex items-center gap-1">
        <ThemeToggle />
        <LogoutButton />
      </div>
    </div>
  );
}
