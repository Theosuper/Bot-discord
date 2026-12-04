import { AppSidebar } from "@/components/app-sidebar";
import { ToggleSidebar } from "@/components/ToggleSidebar";
import { Button } from "@/components/ui/button";
import { SidebarProvider, useSidebar } from "@/components/ui/sidebar";
import { useUserStore } from "@/zustand/user.store";
import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { SidebarIcon } from "lucide-react";

export const Route = createFileRoute("/_authenticated")({
  component: RouteComponent,
  beforeLoad: async ({}) => {
    const { user } = useUserStore.getState();
    if (!user) {
      throw redirect({
        to: "/login",
      });
    }
  },
});

function RouteComponent() {
  return (
    <>
      <SidebarProvider>
        <AppSidebar />
        <main>
          <ToggleSidebar />
          <Outlet />
        </main>
      </SidebarProvider>
    </>
  );
}
