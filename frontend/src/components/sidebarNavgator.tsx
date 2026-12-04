import { Link, type LinkProps } from "@tanstack/react-router";
import { SidebarMenuButton, SidebarMenuItem } from "./ui/sidebar";

type SidebarNavgatorProps = {
  name: string;
  route: LinkProps["to"];
};

export function SidebarNavgator({ name, route }: SidebarNavgatorProps) {
  return (
    <>
      <SidebarMenuItem className="pl-2">
        <SidebarMenuButton render={<Link to={route} />}>
          {name}
        </SidebarMenuButton>
      </SidebarMenuItem>
    </>
  );
}
