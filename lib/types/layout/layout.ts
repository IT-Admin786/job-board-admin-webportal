import { Route } from "next";

export type SidebarItemLink = {
  name: string;
  href: Route;
  isSelected: boolean;
};
