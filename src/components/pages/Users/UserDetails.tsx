import { useParams } from "react-router-dom";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "../../ui/breadcrumb";
import CardList from "../../cards/CardList";
import { AppAreaChart } from "../../charts/AppAreaChart";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "../../ui/hover-card";
import { BadgeCheck, User, Star } from "lucide-react";
import { Progress } from "../../ui/progress";
import { Badge } from "../../ui/badge";
import EditUser from "./EditUser";

const UserDetails = () => {
  const { userId } = useParams();

  // fetch user info with userId, e.g. useEffect + fetch, or React Query
  // className="w-[90%] mx-auto p-3 border-2 rounded-lg"
  return (
    <div className="p-3">
      {/* Breadcrumb */}
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink render={<a href="/">Home</a>} />
          </BreadcrumbItem>
          <BreadcrumbSeparator />

          <BreadcrumbItem>
            <BreadcrumbLink render={<a href="/users">Users</a>} />
          </BreadcrumbItem>
          <BreadcrumbSeparator />

          <BreadcrumbItem>
            <BreadcrumbPage>{userId}: John Doe</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {/* CONTAINER */}
      <div className="mt-5 flex flex-col xl:flex-row gap-6">
        {/* LEFT */}
        <div className="w-full xl:w-1/3 space-y-6">
          {/* USER BADGES */}
          <div className="bg-primary-foreground/10 p-4 rounded-md hover:bg-primary-foreground/20 flex flex-col gap-1">
            <h2 className="text-lg font-semibold">User Badges</h2>
            <div className="flex gap-2 mt-3">
              <HoverCard>
                <HoverCardTrigger delay={100} closeDelay={100}>
                  <BadgeCheck
                    size={36}
                    className="rounded-full p-2 bg-green-700/70"
                  />
                </HoverCardTrigger>
                <HoverCardContent>
                  <div className="flex flex-col gap-2 justify-center items-center">
                    <h3 className="font-bold">Verified User</h3>
                    <p className="text-sm text-muted-foreground">
                      This User Has Been Verified
                    </p>
                  </div>
                </HoverCardContent>
              </HoverCard>

              <HoverCard>
                <HoverCardTrigger delay={100} closeDelay={100}>
                  <User size={36} className="rounded-full p-2 bg-blue-700/70" />
                </HoverCardTrigger>
                <HoverCardContent>
                  <div className="flex flex-col gap-2 justify-center items-center">
                    <h3 className="font-bold">Profile</h3>
                    <p className="text-sm text-muted-foreground">
                      View profile details
                    </p>
                  </div>
                </HoverCardContent>
              </HoverCard>

              <HoverCard>
                <HoverCardTrigger delay={100} closeDelay={100}>
                  <Star
                    size={36}
                    className="rounded-full p-2 bg-yellow-500/70"
                  />
                </HoverCardTrigger>
                <HoverCardContent>
                  <div className="flex flex-col gap-2 justify-center items-center">
                    <h3 className="font-bold">Top Performer</h3>
                    <p className="text-sm text-muted-foreground">
                      High activity & contributions
                    </p>
                  </div>
                </HoverCardContent>
              </HoverCard>
            </div>
          </div>

          {/* USER INFO */}
          <div className="bg-primary-foreground/10 p-4 rounded-md hover:bg-primary-foreground/20 flex flex-col gap-1">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">User Information</h2>

              <EditUser />
            </div>

            <div className="mt-4">
              <div className="flex flex-col gap-3 mb-7">
                <p className="text-sm text-muted-foreground">
                  Profile Completion
                </p>
                <Progress value={67} />
              </div>

              <div className="flex items-center gap-3 mb-3">
                <span className="font-bold">Email:</span>
                <span>John.Doe@gmail.com</span>
              </div>

              <div className="flex items-center gap-3 mb-3">
                <span className="font-bold">Phone:</span>
                <span>+1 234 567 890</span>
              </div>

              <div className="flex items-center gap-3 mb-3">
                <span className="font-bold">Location:</span>
                <span>Australia, Sydney, AU</span>
              </div>

              <div className="flex items-center gap-3 mb-3">
                <span className="font-bold">Role:</span>
                <Badge variant="secondary">Admin</Badge>
              </div>

              <p className="text-sm text-muted-foreground font-bold">
                Joined On: 01-01-2026
              </p>
            </div>
          </div>

          {/* CARD-LIST */}
          <div className="bg-primary-foreground/10 p-4 rounded-md hover:bg-primary-foreground/20 flex flex-col gap-1">
            <CardList />
          </div>
        </div>

        {/* RIGHT */}
        <div className="w-full xl:w-2/3 space-y-6">
          {/* USER CARD */}
          <div className="bg-primary-foreground/10 p-4 rounded-md hover:bg-primary-foreground/20 flex flex-col gap-1">
            <h2 className="text-lg font-semibold">User Card</h2>
          </div>
          {/* CHART */}
          <div className="bg-primary-foreground/10 p-4 rounded-md flex flex-col gap-1">
            <AppAreaChart title="User Activity" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDetails;
