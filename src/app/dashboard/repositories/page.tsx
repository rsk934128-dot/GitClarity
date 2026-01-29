'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { GitMerge, RefreshCw, Lock, Unlock, ExternalLink, Zap, Trash2, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import { type Repository } from "@/lib/types";
import { Skeleton } from "@/components/ui/skeleton";
import { formatDistanceToNow } from "date-fns";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";

function RepositoriesSkeleton() {
    return (
        <div className="rounded-md border">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead className="w-2/5">Name</TableHead>
                        <TableHead>Visibility</TableHead>
                        <TableHead>Last Scan</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {[...Array(5)].map((_, i) => (
                        <TableRow key={i}>
                            <TableCell>
                                <div className="flex items-center gap-3">
                                    <Skeleton className="h-4 w-4" />
                                    <Skeleton className="h-4 w-4/5" />
                                </div>
                            </TableCell>
                            <TableCell>
                                <Skeleton className="h-6 w-20" />
                            </TableCell>
                            <TableCell>
                                <Skeleton className="h-4 w-24" />
                            </TableCell>
                            <TableCell className="text-right">
                                 <Skeleton className="h-8 w-20 ml-auto" />
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    )
}


export default function RepositoriesPage() {
    const [repos, setRepos] = useState<Repository[]>([]);
    const [loading, setLoading] = useState(true);
    const [scanning, setScanning] = useState<Record<string, boolean>>({});
    const { toast } = useToast();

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
             toast({
                variant: "destructive",
                title: "Error fetching repositories",
                description: "Could not load your repositories from GitHub.",
            });
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchRepositories();
    }, []);

    async function handleScan(repoId: string) {
        setScanning(prev => ({...prev, [repoId]: true}));
        
        try {
            const response = await fetch(`/api/github/repos/${repoId}/scan`, {
                method: 'POST'
            });

            if(!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || 'Scan failed');
            }

            const { lastScan } = await response.json();

            setRepos(prevRepos => prevRepos.map(r => r.id === repoId ? {...r, lastScan: new Date(lastScan) } : r));
            
            toast({
                title: "Scan Complete",
                description: "Repository analysis has been successfully updated.",
            });

        } catch (error: any) {
            console.error(error);
            toast({
                variant: "destructive",
                title: "Scan Failed",
                description: error.message || "An unexpected error occurred during the scan.",
            });
        } finally {
            setScanning(prev => ({...prev, [repoId]: false}));
        }
    }


    const renderContent = () => {
        if (loading) {
            return <RepositoriesSkeleton />;
        }

        if (repos.length === 0) {
            return (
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
            );
        }

        return (
            <div className="rounded-md border">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="w-2/5">Name</TableHead>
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
                                        <GitMerge className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                                        <a href={repo.htmlUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:underline truncate">
                                            <span className="truncate">{repo.fullName}</span>
                                            <ExternalLink className="h-3 w-3 text-muted-foreground flex-shrink-0" />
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
                                    <Sheet>
                                        <SheetTrigger asChild>
                                            <Button variant="ghost" size="sm">Manage</Button>
                                        </SheetTrigger>
                                        <SheetContent>
                                            <SheetHeader>
                                                <SheetTitle className="truncate pr-8">{repo.name}</SheetTitle>
                                                <SheetDescription>
                                                     <a href={repo.htmlUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:underline text-muted-foreground truncate">
                                                        <span>{repo.fullName}</span>
                                                        <ExternalLink className="h-3 w-3 flex-shrink-0" />
                                                    </a>
                                                </SheetDescription>
                                            </SheetHeader>
                                            <div className="py-6 space-y-6">
                                                <div>
                                                    <h4 className="text-sm font-medium text-muted-foreground mb-2">Details</h4>
                                                    <div className="space-y-3 text-sm">
                                                        <div className="flex justify-between items-center">
                                                            <span className="text-muted-foreground">Visibility</span>
                                                            <Badge variant={repo.private ? "secondary" : "outline"} className="gap-1.5 items-center">
                                                                {repo.private ? <Lock className="h-3 w-3" /> : <Unlock className="h-3 w-3" />}
                                                                {repo.private ? 'Private' : 'Public'}
                                                            </Badge>
                                                        </div>
                                                        <div className="flex justify-between items-center">
                                                            <span className="text-muted-foreground">Connected</span>
                                                            <span>{formatDistanceToNow(new Date(repo.connectedAt), { addSuffix: true })}</span>
                                                        </div>
                                                        <div className="flex justify-between items-center">
                                                            <span className="text-muted-foreground">Last Scan</span>
                                                            <span>{repo.lastScan ? formatDistanceToNow(new Date(repo.lastScan), { addSuffix: true }) : 'Never'}</span>
                                                        </div>
                                                    </div>
                                                </div>
                                                <Separator />
                                                <div>
                                                    <h4 className="text-sm font-medium text-muted-foreground mb-3">Actions</h4>
                                                    <div className="grid gap-2">
                                                        <Button variant="outline" onClick={() => handleScan(repo.id)} disabled={scanning[repo.id]}>
                                                            {scanning[repo.id] ? (
                                                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                                            ) : (
                                                                <Zap className="mr-2 h-4 w-4" />
                                                            )}
                                                            Trigger Repository Scan
                                                        </Button>
                                                        <Button variant="destructive" disabled>
                                                            <Trash2 className="mr-2 h-4 w-4" />
                                                            Disconnect Repository
                                                        </Button>
                                                    </div>
                                                </div>
                                            </div>
                                            <SheetFooter>
                                                <p className="text-xs text-muted-foreground">Repo ID: {repo.id}</p>
                                            </SheetFooter>
                                        </SheetContent>
                                    </Sheet>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        );
    };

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
                        {loading ? 'Loading your repositories from GitHub...' : `You have ${repos.length} repositories connected.`}
                    </CardDescription>
                </CardHeader>
                <CardContent>
                   {renderContent()}
                </CardContent>
            </Card>
        </div>
    )
}
