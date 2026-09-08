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

import { PATH_ICONS, PATH_LABELS, PATHS } from "@/lib/constants";
import { PathIconKeys, PathLabelKey } from "@/lib/types";
import { SidebarItemLink } from "@/lib/types/layout";
import {
  getPathLabelHeaderKeyFromPath,
  getPathTreeEntries,
  isPathMatch,
} from "@/lib/utils";
import { SidebarAccordion } from "./sidebar-accordion";

export function AppSidebar() {
  const pathname = usePathname();
  const [value, setValue] = useState<PathLabelKey>(
    getPathLabelHeaderKeyFromPath(pathname),
  );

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
            {getPathTreeEntries(PATHS).map(([key, pathValue]) => {
              const links: SidebarItemLink[] = [];
              const isAccordionSelected = value === key;

              let isSingle = false;

              const icon =
                key in PATH_ICONS ? PATH_ICONS[key as PathIconKeys] : Component;

              if (typeof pathValue === "string") {
                isSingle = true;
                links.push({
                  name: PATH_LABELS[key],
                  href: pathValue as Route,
                  isSelected: pathname === pathValue,
                });
              } else {
                const entries = getPathTreeEntries(pathValue);

                entries.forEach(([key, subPathValue]) => {
                  links.push({
                    name: PATH_LABELS[key],
                    href: subPathValue as Route,
                    isSelected: isPathMatch(pathname, subPathValue as string),
                  });
                });
              }

              return (
                <SidebarAccordion
                  isSingle={isSingle}
                  isSelected={isAccordionSelected}
                  key={key}
                  value={key}
                  label={PATH_LABELS[key]}
                  icon={icon}
                  links={links}
                />
              );
            })}
          </SidebarGroup>
        </Accordion>
      </SidebarContent>

      <SidebarFooter>
        <small>&copy; All rights reserved</small>
      </SidebarFooter>
    </Sidebar>
  );
}
