'use client';

import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { GitMerge, RefreshCw, Link as LinkIcon, Lock, Unlock, ExternalLink } from "lucide-react";
import { useEffect, useState } from "react";
import { type Repository } from "@/lib/types";
import { Skeleton } from "@/components/ui/skeleton";
import Link from "next/link";
import { formatDistanceToNow } from "date-fns";

function RepositoriesSkeleton() {
    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Visibility</TableHead>
                    <TableHead>Last Scan</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {[...Array(3)].map((_, i) => (
                    <TableRow key={i}>
                        <TableCell>
                            <div className="flex items-center gap-2">
                                <GitMerge className="h-4 w-4 text-muted-foreground" />
                                <Skeleton className="h-4 w-[250px]" />
                            </div>
                        </TableCell>
                        <TableCell>
                            <Skeleton className="h-6 w-[80px]" />
                        </TableCell>
                        <TableCell>
                            <Skeleton className="h-4 w-[100px]" />
                        </TableCell>
                        <TableCell className="text-right">
                             <Skeleton className="h-8 w-[80px] ml-auto" />
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    )
}


export default function RepositoriesPage() {
    const [repos, setRepos] = useState<Repository[]>([]);
    const [loading, setLoading] = useState(true);

    async function fetchRepositories() {
        setLoading(true);
        try {
            const response = await fetch('/api/github/repos');
            if (!response.ok) {
                throw new Error('Failed to fetch repositories');
            }
            const data = await response.json();
            setRepos(data.repos);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchRepositories();
    }, []);

    return (
        <div>
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-headline font-bold">Repositories</h1>
                    <p className="text-muted-foreground">Connect and manage your GitHub repositories.</p>
                </div>
                <Button onClick={fetchRepositories} disabled={loading}>
                    <RefreshCw className={`mr-2 h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
                    Sync Repositories
                </Button>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Your Connected Repositories</CardTitle>
                    <CardDescription>
                        {loading ? 'Loading your repositories from GitHub...' : repos.length > 0 ? `You have ${repos.length} repositories connected.` : 'You have no repositories connected yet.'}
                    </CardDescription>
                </CardHeader>
                <CardContent>
                   {loading ? (
                    <RepositoriesSkeleton />
                   ) : repos.length > 0 ? (
                     <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Name</TableHead>
                                <TableHead>Visibility</TableHead>
                                <TableHead>Last Scan</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {repos.map((repo) => (
                                <TableRow key={repo.id}>
                                    <TableCell className="font-medium">
                                        <div className="flex items-center gap-2">
                                            <GitMerge className="h-4 w-4 text-muted-foreground" />
                                            <a href={repo.htmlUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:underline">
                                                {repo.fullName}
                                                <ExternalLink className="h-3 w-3 text-muted-foreground" />
                                            </a>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant={repo.private ? "secondary" : "outline"} className="gap-1.5 items-center">
                                            {repo.private ? <Lock className="h-3 w-3" /> : <Unlock className="h-3 w-3" />}
                                            {repo.private ? 'Private' : 'Public'}
                                        </Badge>
                                    </TableCell>
                                    <TableCell>
                                        {repo.lastScan ? formatDistanceToNow(new Date(repo.lastScan), { addSuffix: true }) : 'Never'}
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <Button variant="ghost" size="sm">Manage</Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                   ) : (
                    <div className="text-center py-20 border-2 border-dashed rounded-lg">
                        <GitMerge className="mx-auto h-12 w-12 text-muted-foreground" />
                        <h3 className="mt-4 text-lg font-headline font-semibold">No Repositories Found</h3>
                        <p className="mt-2 text-sm text-muted-foreground">
                            It seems you haven't connected any repositories yet.
                        </p>
                        <Button onClick={fetchRepositories} disabled={loading} className="mt-6">
                            <RefreshCw className={`mr-2 h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
                            Sync with GitHub
                        </Button>
                    </div>
                   )}
                </CardContent>
            </Card>
        </div>
    )
}
