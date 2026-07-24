"use client";

import { Database } from "lucide-react";
import Link from "next/link";

import { Accordion } from "@/components/ui/accordion";
import { Separator } from "@/components/ui/separator";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
} from "@/components/ui/sidebar";

import { PATHS } from "@/lib/constants";

import { SidebarAccordion } from "./sidebar-accordion";

export function AppSidebar() {
  return (
    <Sidebar>
      <SidebarHeader>
        <Link href={PATHS.HOME} className="text-lg font-bold">
          Job Board
        </Link>
      </SidebarHeader>

      <Separator />
      <SidebarContent>
        <Accordion type="single" collapsible>
          <SidebarGroup>
            <SidebarAccordion
              value="master management"
              label="Master Management"
              icon={Database}
              links={[
                { name: "Country", href: PATHS.MASTER_MANAGEMENT.COUNTRY },
                { name: "State", href: PATHS.MASTER_MANAGEMENT.STATE },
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
