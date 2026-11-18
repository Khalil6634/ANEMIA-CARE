import { Link, useLocation } from "react-router";
import {
  Home,
  User,
  ChevronDown,
  ChevronsRight,
  Settings,
  HelpCircle,
  HeartPulse,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
  useSidebar,
} from "@/components/ui/sidebar";

const mainMenuItems = [
  { title: "Dashboard", url: "/Admin/", icon: Home },
  { title: "Peserta", url: "/Admin/Peserta", icon: User, badge: 3 },
];

const accountMenuItems = [
  { title: "Settings", url: "/settings", icon: Settings },
  { title: "Help & Support", url: "/help", icon: HelpCircle },
];

export const AppSidebar = () => {
  const location = useLocation();
  const { open, toggleSidebar } = useSidebar();

  return (
    <Sidebar
      collapsible="icon"
      className="border-r border-gray-200 bg-white! dark:border-gray-800 dark:bg-gray-900!"
    >
      {/* Header Brand */}
      <SidebarHeader className="border-b border-gray-200 p-3 dark:border-gray-800">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              size="lg"
              className="flex items-center gap-3 hover:bg-gray-50! dark:hover:bg-gray-800!"
            >
              <div className="p-2 rounded-full bg-rose-500 flex items-center justify-center text-white shadow-sm">
                <HeartPulse className="w-5 h-5" />
              </div>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-semibold text-gray-900 dark:text-gray-100">
                  ANEMIA-CARE
                </span>
                <span className="truncate text-xs text-gray-500 dark:text-gray-400">
                  Admin
                </span>
              </div>
              <ChevronDown className="ml-auto size-4 text-gray-400" />
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      {/* Content: Main Menu & Account Group */}
      <SidebarContent className="bg-white! py-3 dark:bg-gray-900!">
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu className="space-y-1">
              {mainMenuItems.map((item) => {
                const isActive = location.pathname === item.url;
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      isActive={isActive}
                      tooltip={item.title}
                      className="h-11 rounded-md px-3 text-gray-600 hover:bg-gray-50! hover:text-gray-900! data-[active=true]:border-l-2 data-[active=true]:border-blue-500 data-[active=true]:bg-blue-50! data-[active=true]:font-medium data-[active=true]:text-blue-700! dark:text-gray-400 dark:hover:bg-gray-800! dark:data-[active=true]:bg-blue-900/50! dark:data-[active=true]:text-blue-300!"
                    >
                      <Link
                        to={item.url}
                        className="flex w-full items-center gap-3"
                      >
                        <item.icon className="size-4 shrink-0" />
                        <span className="truncate">{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                    {item.badge && (
                      <SidebarMenuBadge className="right-3 flex size-5 items-center justify-center rounded-full bg-blue-500! text-xs font-medium text-white! dark:bg-blue-600!">
                        {item.badge}
                      </SidebarMenuBadge>
                    )}
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarSeparator className="my-2 bg-gray-200 dark:bg-gray-800" />

        <SidebarGroup>
          <SidebarGroupLabel className="px-3 text-xs font-medium tracking-wide text-gray-500 uppercase dark:text-gray-400">
            Account
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="space-y-1">
              {accountMenuItems.map((item) => {
                const isActive = location.pathname === item.url;
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      isActive={isActive}
                      tooltip={item.title}
                      className="h-11 rounded-md px-3 text-gray-600 hover:bg-gray-50! hover:text-gray-900! data-[active=true]:border-l-2 data-[active=true]:border-blue-500 data-[active=true]:bg-blue-50! data-[active=true]:font-medium data-[active=true]:text-blue-700! dark:text-gray-400 dark:hover:bg-gray-800! dark:data-[active=true]:bg-blue-900/50! dark:data-[active=true]:text-blue-300!"
                    >
                      <Link
                        to={item.url}
                        className="flex w-full items-center gap-3"
                      >
                        <item.icon className="size-4 shrink-0" />
                        <span className="truncate">{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      {/* Footer Toggle ("<< Hide") */}
      <SidebarFooter className="border-t border-gray-200 bg-white! p-2 dark:border-gray-800 dark:bg-gray-900!">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              onClick={toggleSidebar}
              tooltip={open ? "Hide" : "Expand"}
              className="flex h-10 items-center gap-3 text-gray-600 hover:bg-gray-50! dark:text-gray-300 dark:hover:bg-gray-800!"
            >
              <ChevronsRight
                className={`size-4 shrink-0 text-gray-500 transition-transform duration-300 ${
                  open ? "rotate-180" : ""
                }`}
              />
              <span>Hide</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
};
