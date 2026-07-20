"use client";

import { Globe } from "lucide-react";
import Link from "next/link";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
} from "@/components/ui/sidebar";
import { SidebarAccordion } from "./sidebar-accordion";
import { Accordion } from "@/components/ui/accordion";
import { Separator } from "@/components/ui/separator";

import { PATHS } from "@/lib/constants";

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
              value="location"
              label="Location"
              icon={Globe}
              links={[{ name: "Country", href: PATHS.HOME }]}
            />
          </SidebarGroup>
        </Accordion>
      </SidebarContent>

      <Separator />
      <SidebarFooter>&copy; All rights reserved</SidebarFooter>
    </Sidebar>
  );
}
