import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "../../ui/card";

const TeamPage = () => {
  return (
    <div className="p-4">
      <Card className="max-w-3xl mx-auto">
        <CardHeader>
          <CardTitle>Team Members</CardTitle>
          <CardDescription>
            Manage your account collaborators and roles.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <ul className="space-y-3">
            <li className="rounded-lg bg-muted p-4">
              <p className="font-medium">Alex Johnson</p>
              <p className="text-sm text-muted-foreground">Owner</p>
            </li>
            <li className="rounded-lg bg-muted p-4">
              <p className="font-medium">Maya Patel</p>
              <p className="text-sm text-muted-foreground">Designer</p>
            </li>
            <li className="rounded-lg bg-muted p-4">
              <p className="font-medium">Samuel Green</p>
              <p className="text-sm text-muted-foreground">Product manager</p>
            </li>
          </ul>
          <div className="rounded-lg bg-muted p-4">
            <p className="text-sm text-muted-foreground">Invitations</p>
            <p className="mt-2 font-medium">
              3 pending invites to join your team.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default TeamPage;
