import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "../../ui/breadcrumb";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";

const CalendarPage = () => {
  return (
    <div className="p-4">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink render={<a href="/">Home</a>} />
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Calendar</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="mt-6 max-w-xl">
        <Card className="border-violet-500/30 bg-violet-50 text-violet-900 shadow-sm dark:border-violet-500/30 dark:bg-violet-950/20 dark:text-violet-100">
          <CardHeader>
            <CardTitle>Calendar</CardTitle>
          </CardHeader>
          <CardContent className="text-sm leading-6">
            Plan upcoming sessions, meetings, and reminders from a single place.
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default CalendarPage;
