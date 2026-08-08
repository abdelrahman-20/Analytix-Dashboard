import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "../../ui/card";

const SubscriptionPage = () => {
  return (
    <div className="p-4">
      <Card className="max-w-3xl mx-auto">
        <CardHeader>
          <CardTitle>Subscription</CardTitle>
          <CardDescription>
            View your active plan and renewal schedule.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="rounded-lg bg-muted p-4">
            <p className="text-sm text-muted-foreground">Plan</p>
            <p className="mt-1 text-lg font-semibold">Pro Annual</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg bg-muted p-4">
              <p className="text-sm text-muted-foreground">Status</p>
              <p className="mt-1 font-medium">Active</p>
            </div>
            <div className="rounded-lg bg-muted p-4">
              <p className="text-sm text-muted-foreground">Renewal date</p>
              <p className="mt-1 font-medium">June 8, 2027</p>
            </div>
          </div>
          <div className="rounded-lg bg-muted p-4">
            <p className="text-sm text-muted-foreground">Features</p>
            <ul className="mt-2 space-y-1 text-sm">
              <li>Unlimited projects</li>
              <li>Priority support</li>
              <li>Advanced reporting</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default SubscriptionPage;
