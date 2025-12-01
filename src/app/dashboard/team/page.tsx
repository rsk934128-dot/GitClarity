'use client';

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, Plus, User as UserIcon } from "lucide-react";
import { useEffect, useState } from "react";
import type { Team, User } from "@/lib/types";
import { Skeleton } from "@/components/ui/skeleton";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface TeamWithMembers extends Omit<Team, 'members'> {
  members: User[];
}

function TeamSkeleton() {
  return (
    <Card>
      <CardHeader>
        <Skeleton className="h-7 w-48" />
        <Skeleton className="h-4 w-64 mt-2" />
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex items-center space-x-4">
              <Skeleton className="h-12 w-12 rounded-full" />
              <div className="space-y-2">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-4 w-48" />
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}


export default function TeamPage() {
  const [team, setTeam] = useState<TeamWithMembers | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchTeam() {
      try {
        setLoading(true);
        const response = await fetch('/api/team');
        if (!response.ok) {
          throw new Error('Failed to fetch team data');
        }
        const data = await response.json();
        setTeam(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }
    fetchTeam();
  }, []);

  const getInitials = (name: string) => {
    const parts = name.split(' ');
    if (parts.length > 1) {
      return `${parts[0][0]}${parts[parts.length - 1][0]}`;
    }
    return name.substring(0, 2);
  };
  
  const renderContent = () => {
    if (loading) {
      return <TeamSkeleton />;
    }

    if (!team || team.members.length === 0) {
      return (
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
                  <h3 className="mt-4 text-lg font-medium">Could not load team data</h3>
                  <p className="mt-1 text-sm text-muted-foreground">There was an issue fetching your team information. Please try again.</p>
                   <Button variant="outline" className="mt-4" onClick={() => window.location.reload()}>
                      Reload Page
                  </Button>
              </div>
          </CardContent>
        </Card>
      );
    }
    
    return (
      <Card>
        <CardHeader>
            <CardTitle>{team.name}</CardTitle>
            <CardDescription>
              {team.members.length} member(s). You can invite more members to collaborate.
            </CardDescription>
        </CardHeader>
        <CardContent>
            <div className="space-y-4">
              {team.members.map(member => (
                <div key={member.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                     <Avatar className="h-12 w-12">
                        <AvatarImage src={member.avatar} alt={member.name} />
                        <AvatarFallback>{getInitials(member.name)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold">{member.name}</p>
                      <p className="text-sm text-muted-foreground">{member.login}</p>
                    </div>
                  </div>
                   {team.ownerId === member.id && (
                    <div className="text-xs text-muted-foreground font-semibold uppercase">Owner</div>
                  )}
                </div>
              ))}
            </div>
        </CardContent>
      </Card>
    );
  }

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
      {renderContent()}
    </div>
  );
}
