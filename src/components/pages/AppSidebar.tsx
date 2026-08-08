import {
  Home,
  Inbox,
  Settings,
  Calendar,
  Plus,
  Projector,
  User,
} from "lucide-react";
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
} from "../ui/sidebar";
import { Link } from "react-router-dom";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { Button } from "../ui/button";
import React from "react";

const items = [
  { title: "Home", url: "/", icon: Home },
  { title: "User", url: "/users/john-doe", icon: User },
  { title: "Inbox", url: "/inbox", icon: Inbox },
  { title: "Calendar", url: "/calendar", icon: Calendar },
  { title: "Settings", url: "/settings", icon: Settings },
];

const userName = "John Doe";

const AppSidebar = () => {
  return (
    <Sidebar collapsible="icon">
      {/* <SidebarHeader /> */}
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
            // render={}
            >
              <React.Fragment key="sidebar-img">
                <Link to="/" className="flex justify-center items-center">
                  <img src="/rumble.svg" width={30} height={30} />
                </Link>
              </React.Fragment>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <hr />

      {/* Sidebar Content */}
      <SidebarContent>
        {/* Group-1 : Application*/}
        <SidebarGroup>
          <SidebarGroupLabel>Application</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => {
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton>
                      <Link
                        to={item.url}
                        className="flex justify-between items-center gap-3"
                      >
                        <item.icon />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Group-2 : Actions*/}
        <SidebarGroup>
          <SidebarGroupLabel>Actions</SidebarGroupLabel>
          <SidebarGroupAction>
            <Plus /> <span className="sr-only">Add Project</span>
          </SidebarGroupAction>

          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <Link
                    to="#"
                    className="flex justify-between items-center gap-3"
                  >
                    <Projector />
                    <span>See All Projects</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>

              <SidebarMenuItem>
                <SidebarMenuButton>
                  <Link
                    to="/about"
                    className="flex justify-between items-center gap-3"
                  >
                    <Plus />
                    <span>Add New Project</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <hr />

      {/* <SidebarFooter /> */}
      <SidebarFooter>
        <DropdownMenu>
          <DropdownMenuTrigger render={<Button variant="outline" />}>
            <span className="truncate group-data-[collapsible=icon]:hidden">
              {userName}
            </span>
            <span className="hidden group-data-[collapsible=icon]:inline">
              {`${userName
                .split(" ")
                .map((n) => n[0])
                .join("")}`}
            </span>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="p-2">
            <DropdownMenuGroup>
              <DropdownMenuLabel className="text-center">
                My Account
              </DropdownMenuLabel>

              <DropdownMenuItem>
                <Link to="/billing">Billing</Link>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Link to="/subscription">Subscription</Link>
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />

            <DropdownMenuGroup>
              <DropdownMenuItem>
                <Link to="/team">Team</Link>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Link to="/users/userID">Edit Profile</Link>
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarFooter>
    </Sidebar>
  );
};

export default AppSidebar;
