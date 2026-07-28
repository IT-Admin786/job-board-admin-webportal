"use client";

import { BookOpenText, Component } from "lucide-react";
import { Route } from "next";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { Accordion } from "@/components/ui/accordion";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
} from "@/components/ui/sidebar";

import { PATH_LABELS, PATHS, SIDEBAR_EXCLUDED_PATHS } from "@/lib/constants";
import { PathLabelKey } from "@/lib/types";
import { SidebarItemLink } from "@/lib/types/layout";
import { getPathTreeEntries } from "@/lib/utils";
import { SidebarAccordion } from "./sidebar-accordion";

export function AppSidebar() {
  const pathname = usePathname();
  const [value, setValue] = useState<PathLabelKey>("HOME");

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <BookOpenText size={26} />
          <Link
            href={PATHS.HOME}
            className="text-lg font-bold p-2 hover:underline"
          >
            Job Board
          </Link>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <Accordion
          type="single"
          collapsible
          value={value}
          onValueChange={(value) => setValue(value as PathLabelKey)}
        >
          <SidebarGroup>
            {getPathTreeEntries(PATHS)
              .filter(([key]) => !SIDEBAR_EXCLUDED_PATHS.includes(key))
              .map(([key, value]) => {
                const links: SidebarItemLink[] = [];
                let isSingle = false;

                if (typeof value === "string") {
                  isSingle = true;
                  links.push({
                    name: PATH_LABELS[key],
                    href: value as Route,
                    isSelected: pathname === value,
                  });
                }

                const entries = getPathTreeEntries(value);

                entries.forEach(([key, value]) => {
                  links.push({
                    name: PATH_LABELS[key],
                    href: value as Route,
                    isSelected: pathname === value,
                  });
                });

                return (
                  <SidebarAccordion
                    isSingle={isSingle}
                    key={key}
                    value={key}
                    label={PATH_LABELS[key]}
                    icon={Component}
                    links={links}
                  />
                );
              })}
          </SidebarGroup>
        </Accordion>
      </SidebarContent>

      <SidebarFooter>&copy; All rights reserved</SidebarFooter>
    </Sidebar>
  );
}
