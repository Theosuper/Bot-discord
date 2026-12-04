import { SidebarIcon } from "lucide-react";
import { Button } from "./ui/button";
import { useSidebar } from "./ui/sidebar";

export function ToggleSidebar() {
  const { toggleSidebar } = useSidebar();
  return (
    <>
      <Button onClick={toggleSidebar}>
        <SidebarIcon />
      </Button>
    </>
  );
}
