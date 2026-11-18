import { Outlet } from "react-router";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/FixedComponents/AppSidebar";
import Navbar from "@/components/FixedComponents/Navbar";

function MainLayout() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <main className="w-full">
        <Navbar Element={<SidebarTrigger className={'text-rose-500'}/>}/>
        <Outlet />
      </main>
    </SidebarProvider>
  );
}

export default MainLayout;
