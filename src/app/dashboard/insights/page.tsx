import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Bot } from "lucide-react";

export default function InsightsPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-headline font-bold">AI Insights</h1>
        <p className="text-muted-foreground">
          Your AI-powered repository analysis and recommendations.
        </p>
      </div>

       <Card>
        <CardHeader>
            <CardTitle>Code Quality & Productivity Report</CardTitle>
            <CardDescription>
            Daily insights are generated here. Connect repositories to get started.
            </CardDescription>
        </CardHeader>
        <CardContent>
            <div className="text-center py-20 border-2 border-dashed rounded-lg">
                <Bot className="mx-auto h-12 w-12 text-muted-foreground" />
                <h3 className="mt-4 text-lg font-medium">Awaiting Data</h3>
                <p className="mt-1 text-sm text-muted-foreground">AI insights will appear here after the first repository scan.</p>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
