// import { ArrowRight, ShieldCheck, Sparkles, Zap } from "lucide-react";
// import { Button } from "./ui/button";
// const highlights = [
//   {
//     title: "Modern UI",
//     description:
//       "Craft polished layouts with a clean, responsive design system.",
//     icon: Sparkles,
//   },
//   {
//     title: "Fast Workflow",
//     description:
//       "Build and iterate quickly with reusable components and utilities.",
//     icon: Zap,
//   },
//   {
//     title: "Reliable Foundation",
//     description:
//       "Stay consistent with accessible components and flexible styling.",
//     icon: ShieldCheck,
//   },
// ];

import { cn } from "@/lib/utils";
import AppBarChar from "../charts/AppBarChar";
import { AppAreaChart } from "../charts/AppAreaChart";
import CardList from "../cards/CardList";
import AppPieChart from "../charts/AppPieChart";
import TodoList from "./TodoList";

const MainContent = () => {
  return (
    <div
      className={cn(
        "grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-4 gap-4 p-4",
      )}
    >
      <div className="bg-primary-foreground/10 p-4 rounded-md lg:col-span-2 hover:bg-primary-foreground/20">
        <AppBarChar />
      </div>

      <div className="bg-primary-foreground/10 p-4 rounded-md lg:col-span-1 hover:bg-primary-foreground/20">
        <AppPieChart />
      </div>

      <div className="bg-primary-foreground/10 p-4 rounded-md lg:col-span-1 hover:bg-primary-foreground/20">
        <CardList title="popular-content" />
      </div>

      <div className="bg-primary-foreground/10 p-4 rounded-md lg:col-span-1 hover:bg-primary-foreground/20">
        <TodoList />
      </div>

      <div className="bg-primary-foreground/10 p-4 rounded-md lg:col-span-1 hover:bg-primary-foreground/20">
        <CardList />
      </div>

      <div className="bg-primary-foreground/10 p-4 rounded-md lg:col-span-2 hover:bg-primary-foreground/20">
        <AppAreaChart />
      </div>
    </div>
  );
};

export default MainContent;
