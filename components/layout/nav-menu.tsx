import Link from "next/link";

import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { SidebarTrigger } from "@/components/ui/sidebar";

import { PATHS } from "@/lib/constants";

export function AppHeader() {
  return (
    <div className="flex justify-between items-center w-full px-4">
      <NavigationMenu>
        <NavigationMenuList className="py-2">
          <SidebarTrigger />
          <NavigationMenuItem>
            <NavigationMenuLink
              asChild
              className={navigationMenuTriggerStyle()}
            >
              <Link href={PATHS.HOME}>Documentation</Link>
            </NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>

      <div className="h-8 w-8 bg-foreground rounded-full"></div>
    </div>
  );
}
