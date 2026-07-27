"use client";

import { BookOpenText, Component } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";

import { Accordion } from "@/components/ui/accordion";
import { Separator } from "@/components/ui/separator";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
} from "@/components/ui/sidebar";
import { SidebarAccordion } from "./sidebar-accordion";

import { PATHS, SIDEBAR_ACCORDION_VALUES } from "@/lib/constants";
import { getSidebarAccordionValue } from "@/lib/utils";

export function AppSidebar() {
  const pathname = usePathname();
  const [value, setValue] = useState<SIDEBAR_ACCORDION_VALUES>(
    getSidebarAccordionValue(pathname),
  );

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <BookOpenText size={26} />
          <Link
            href={PATHS.HOME.route}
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
          onValueChange={(value) => setValue(value as SIDEBAR_ACCORDION_VALUES)}
        >
          <SidebarGroup>
            <SidebarAccordion
              value={SIDEBAR_ACCORDION_VALUES.MASTER_MANAGEMENT}
              label="Master Management"
              icon={Component}
              links={[
                {
                  name: "Country",
                  href: PATHS.MASTER_MANAGEMENT.COUNTRY.route,
                  isSelected:
                    pathname === PATHS.MASTER_MANAGEMENT.COUNTRY.route,
                },
                {
                  name: "State",
                  href: PATHS.MASTER_MANAGEMENT.STATE.route,
                  isSelected: pathname === PATHS.MASTER_MANAGEMENT.STATE.route,
                },
              ]}
            />
          </SidebarGroup>
        </Accordion>
      </SidebarContent>

      <Separator />
      <SidebarFooter>&copy; All rights reserved</SidebarFooter>
    </Sidebar>
  );
}
