"use client";

import { Dot, LucideIcon } from "lucide-react";
import Link from "next/link";

import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import { SidebarItemLink } from "@/lib/types/layout/layout";

type SidebarAccordionProps = {
  value: string;
  label: string;
  icon: LucideIcon;
  links: SidebarItemLink[];
};

export function SidebarAccordion({
  value,
  icon,
  links,
  label,
}: SidebarAccordionProps) {
  const Icon = icon;
  return (
    <AccordionItem value={value}>
      <AccordionTrigger className="hover:bg-gray-700 px-2 py-1 hover:no-underline flex items-center gap-2">
        <Icon size={20} /> {label}
      </AccordionTrigger>
      <AccordionContent className="py-2 h-auto">
        {links.map((link) => {
          return (
            <div key={link.href} className="items-center flex">
              <Dot />
              <Link
                href={link.href}
                className="!no-underline hover:bg-gray-700 w-full block py-1 px-2 rounded-lg"
              >
                {link.name}
              </Link>
            </div>
          );
        })}
      </AccordionContent>
    </AccordionItem>
  );
}
