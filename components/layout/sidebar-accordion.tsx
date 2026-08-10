"use client";

import { Dot, LucideIcon } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import { PathLabelKey } from "@/lib/types";
import { SidebarItemLink } from "@/lib/types/layout";
import { cn } from "@/lib/utils";

type SidebarAccordionProps = {
  value: PathLabelKey;
  label: string;
  icon: LucideIcon;
  links: SidebarItemLink[];
  isSingle: boolean;
  isSelected?: boolean;
};

export function SidebarAccordion({
  value,
  icon,
  links,
  label,
  isSingle,
  isSelected,
}: SidebarAccordionProps) {
  const Icon = icon;
  const router = useRouter();
  const isSingleAndSelected = isSingle && links[0].isSelected;
  return (
    <AccordionItem value={value} className="border-none">
      <AccordionTrigger
        className={cn(
          "hover:bg-muted p-2 hover:no-underline flex items-center gap-2",
          isSelected && "bg-secondary text-secondary-foreground",
          isSingle && "justify-start cursor-pointer",
          isSingleAndSelected &&
            "bg-primary text-primary-foreground hover:bg-primary",
        )}
        isDropdownIconHidden={isSingle}
        onClick={() => isSingle && router.push(links[0].href)}
      >
        <Icon size={20} /> {label}
      </AccordionTrigger>

      {!isSingle && (
        <AccordionContent className={cn("p-2 h-auto space-y-1")}>
          {links.length &&
            links.map((link) => {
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
      )}
    </AccordionItem>
  );
}
