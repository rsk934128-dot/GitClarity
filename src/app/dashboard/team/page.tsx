import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, Plus } from "lucide-react";

export default function TeamPage() {
  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-headline font-bold">Team Management</h1>
          <p className="text-muted-foreground">
            Invite and manage your team members.
          </p>
        </div>
        <Button>
            <Plus className="mr-2 h-4 w-4" />
            Invite Member
        </Button>
      </div>

       <Card>
        <CardHeader>
            <CardTitle>Your Team</CardTitle>
            <CardDescription>
            Manage team members and their permissions.
            </CardDescription>
        </CardHeader>
        <CardContent>
            <div className="text-center py-20 border-2 border-dashed rounded-lg">
                <Users className="mx-auto h-12 w-12 text-muted-foreground" />
                <h3 className="mt-4 text-lg font-medium">You're the only one here</h3>
                <p className="mt-1 text-sm text-muted-foreground">Invite your team to start collaborating on repository insights.</p>
                 <Button variant="outline" className="mt-4">
                    Invite your first team member
                </Button>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
