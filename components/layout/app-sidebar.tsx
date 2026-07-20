import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
} from "@/components/ui/sidebar"
import { Paths } from "@/lib/constants"
import Link from "next/link"

export function AppSidebar() {
  return (
    <Sidebar>
      <SidebarHeader>
      <Link href={Paths.home}>
            Job Board
        </Link>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup >
            hello
        </SidebarGroup>
        <SidebarGroup >
            hello 2
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter >
       &copy; All rights reserved
      </SidebarFooter>
    </Sidebar>
  )
}
