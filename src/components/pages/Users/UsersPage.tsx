import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "../../ui/breadcrumb";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";

const UsersPage = () => {
  return (
    <div className="p-4">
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
        </BreadcrumbList>
      </Breadcrumb>

      <h1 className="mt-5">Users Page</h1>

      <Card className="mt-6 max-w-xl border-amber-500/40 bg-amber-50 text-amber-900 shadow-sm dark:border-amber-500/30 dark:bg-amber-950/20 dark:text-amber-100">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base font-semibold">
            <span aria-hidden="true">⚠️</span>
            Access Restricted
          </CardTitle>
        </CardHeader>
        <CardContent className="text-sm leading-6 text-amber-800 dark:text-amber-200">
          Only admins are allowed to access the users list.
        </CardContent>
      </Card>
    </div>
  );
};

export default UsersPage;
