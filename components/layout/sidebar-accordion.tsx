"use client";

import { Dot, LucideIcon } from "lucide-react";
import Link from "next/link";

import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import { SidebarItemLink } from "@/lib/types/layout/layout";
import { cn } from "@/lib/utils";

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
      <AccordionTrigger className="hover:bg-muted p-2 hover:no-underline flex items-center gap-2">
        <Icon size={20} /> {label}
      </AccordionTrigger>

      <AccordionContent className="p-2 h-auto space-y-1">
        {links.map((link) => {
          return (
            <div
              key={link.href}
              className={cn(
                "rounded-md items-center flex hover:bg-muted",
                link.isSelected &&
                  "bg-primary text-primary-foreground hover:bg-primary [&>a]:hover:text-primary-foreground",
              )}
            >
              <Dot />
              <Link
                href={link.href}
                className={cn("!no-underline w-full block py-1 px-2")}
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
