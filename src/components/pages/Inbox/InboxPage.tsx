import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "../../ui/breadcrumb";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";

const InboxPage = () => {
  return (
    <div className="p-4">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink render={<a href="/">Home</a>} />
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Inbox</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="mt-6 max-w-xl">
        <Card className="border-sky-500/30 bg-sky-50 text-sky-900 shadow-sm dark:border-sky-500/30 dark:bg-sky-950/20 dark:text-sky-100">
          <CardHeader>
            <CardTitle>Inbox</CardTitle>
          </CardHeader>
          <CardContent className="text-sm leading-6">
            Your latest messages and updates are waiting here.
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default InboxPage;
