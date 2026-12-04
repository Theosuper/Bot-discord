import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";
import { ChevronDown, Plus, User2 } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "./ui/collapsible";
import { SidebarNavgator } from "./sidebarNavgator";

export function AppSidebar() {
  return (
    <Sidebar>
      <SidebarHeader className="bg-gray-200">Super nome</SidebarHeader>
      <SidebarContent className="">
        <SidebarNavgator name="Usuários" route="/users" />
        <SidebarNavgator name="chat" route="/chat" />
        <SidebarNavgator name="configurações" route="/config" />
      </SidebarContent>
      <SidebarFooter className="bg-primary text-secondary">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton>
              <User2 /> Username
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
