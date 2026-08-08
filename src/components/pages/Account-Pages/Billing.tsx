import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "../../ui/card";

const BillingPage = () => {
  return (
    <div className="p-4">
      <Card className="max-w-3xl mx-auto">
        <CardHeader>
          <CardTitle>Billing Overview</CardTitle>
          <CardDescription>
            Review your latest invoice and payment details.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-lg bg-muted p-4">
              <p className="text-sm text-muted-foreground">Current plan</p>
              <p className="text-lg font-semibold">Pro</p>
            </div>
            <div className="rounded-lg bg-muted p-4">
              <p className="text-sm text-muted-foreground">Next payment</p>
              <p className="text-lg font-semibold">May 14, 2026</p>
            </div>
            <div className="rounded-lg bg-muted p-4">
              <p className="text-sm text-muted-foreground">Amount due</p>
              <p className="text-lg font-semibold">$49.00</p>
            </div>
          </div>
          <div className="rounded-lg bg-muted p-4">
            <p className="text-sm text-muted-foreground">Payment method</p>
            <p className="mt-2 font-medium">Visa ending in 1234</p>
            <p className="text-sm text-muted-foreground">Expires 12/26</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default BillingPage;
