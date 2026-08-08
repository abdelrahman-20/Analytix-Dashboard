import { Link } from "react-router-dom";
import { ModeToggle } from "../mode-toggle";
import { SidebarTrigger } from "../ui/sidebar";

const Navbar = () => {
  return (
    <div className="p-4 flex w-full items-center justify-between">
      {/* LEFT */}
      <SidebarTrigger size="icon-lg" />

      {/* RIGHT */}
      <div className="flex items-center gap-3">
        {/* Dashboard-Link */}
        <Link to="/">Dashboard</Link>

        {/* Dark-Mode */}
        <ModeToggle />

        {/* Drop-Down Menu */}
        {/* <DropdownMenu>
          <DropdownMenuTrigger render={<Button variant="outline" />}>
            <BarChart />
          </DropdownMenuTrigger>

          <DropdownMenuContent sideOffset={15} align="center">
            <DropdownMenuGroup>
              <DropdownMenuLabel>My Account</DropdownMenuLabel>

              <DropdownMenuItem>
                <Avatar>
                  <AvatarImage src="https://github.com/shadcn.png" />
                  <AvatarFallback>CN</AvatarFallback>
                </Avatar>
              </DropdownMenuItem>

              <DropdownMenuItem>
                <User />
                Profile
              </DropdownMenuItem>

              <DropdownMenuItem>
                <Settings />
                Setting
              </DropdownMenuItem>

              <DropdownMenuItem variant="destructive">
                <LogOut />
                Logout
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu> */}
      </div>
    </div>
  );
};

export default Navbar;
