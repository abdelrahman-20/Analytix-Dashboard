import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "../../ui/breadcrumb";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";

const SettingsPage = () => {
  return (
    <div className="p-4">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink render={<a href="/">Home</a>} />
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Settings</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="mt-6 max-w-xl">
        <Card className="border-emerald-500/30 bg-emerald-50 text-emerald-900 shadow-sm dark:border-emerald-500/30 dark:bg-emerald-950/20 dark:text-emerald-100">
          <CardHeader>
            <CardTitle>Settings</CardTitle>
          </CardHeader>
          <CardContent className="text-sm leading-6">
            Manage profile preferences, notifications, and application settings.
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default SettingsPage;
