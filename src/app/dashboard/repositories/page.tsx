import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { GitMerge, RefreshCw, Link as LinkIcon, Lock } from "lucide-react";

async function getRepositories() {
  // In a real app, you would fetch this from your database
  // For now, we return an empty array
  return [];
}


export default async function RepositoriesPage() {
    const repos = await getRepositories();

    return (
        <div>
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-headline font-bold">Repositories</h1>
                    <p className="text-muted-foreground">Connect and manage your GitHub repositories.</p>
                </div>
                <Button>
                    <RefreshCw className="mr-2 h-4 w-4" />
                    Sync Repositories
                </Button>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Your Connected Repositories</CardTitle>
                    <CardDescription>
                        {repos.length > 0 ? `You have ${repos.length} repositories connected.` : 'You have no repositories connected yet.'}
                    </CardDescription>
                </CardHeader>
                <CardContent>
                   {repos.length > 0 ? (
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
                            {/* Map over repos here */}
                        </TableBody>
                    </Table>
                   ) : (
                    <div className="text-center py-12 border-2 border-dashed rounded-lg">
                        <GitMerge className="mx-auto h-12 w-12 text-muted-foreground" />
                        <h3 className="mt-4 text-lg font-medium">No Repositories Found</h3>
                        <p className="mt-1 text-sm text-muted-foreground">Click "Sync Repositories" to connect your first one.</p>
                    </div>
                   )}
                </CardContent>
            </Card>
        </div>
    )
}
