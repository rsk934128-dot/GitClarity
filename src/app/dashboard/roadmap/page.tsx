import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Rocket, Bot, Zap, Scaling, Building, Target, Lightbulb } from "lucide-react";

const roadmapPhases = [
  {
    phase: "Phase A: UI Polish & Core UX",
    status: "In Progress",
    statusVariant: "secondary",
    icon: <Lightbulb className="h-6 w-6 text-primary" />,
    description: "Building a beautiful, intuitive, and enterprise-grade user interface. This is the foundation for all future features.",
    features: [
      "Repositories Skeleton Loader",
      "Empty State Components",
      "Repository 'Manage' Drawer",
      "Sidebar & Navigation Polish",
      "Micro-interactions & Animations",
    ],
  },
  {
    phase: "Phase B: Analytics Engine",
    status: "Planned",
    statusVariant: "outline",
    icon: <Rocket className="h-6 w-6 text-primary" />,
    description: "The core powerhouse of GitClarity. This phase will implement the backend and UI for deep repository analysis.",
    features: [
      "Backend route for repo scanning (commits, PRs, issues)",
      "Database models for storing analytics",
      "Commit Velocity & Activity Charts",
      "PR Merge Time & Issue Age Analysis",
      "Contributor Leaderboards",
    ],
  },
  {
    phase: "Phase C: AI Insights",
    status: "Planned",
    statusVariant: "outline",
    icon: <Bot className="h-6 w-6 text-primary" />,
    description: "Integrating Generative AI to provide actionable insights, summaries, and predictive analysis.",
    features: [
      "AI-powered Repo Health Score",
      "Automated code review summaries",
      "Natural language suggestions for improvement",
      "Stale issue and PR detection",
      "Productivity trend analysis",
    ],
  },
  {
    phase: "Phase D: Automation & Notifications",
    status: "Future",
    statusVariant: "outline",
    icon: <Zap className="h-6 w-6 text-primary" />,
    description: "Making GitClarity an active assistant in your development workflow.",
    features: [
      "Weekly email summary reports",
      "Slack & Discord integration for alerts",
      "Configurable auto-scanning schedule",
      "Alerts for critical issues (e.g., long-running PRs)",
    ],
  },
  {
    phase: "Phase E: SaaS Launch",
    status: "Future",
    statusVariant: "outline",
    icon: <Target className="h-6 w-6 text-primary" />,
    description: "Preparing GitClarity for the public with full SaaS capabilities.",
    features: [
      "Stripe integration for billing",
      "Free, Pro, and Team pricing plans",
      "User onboarding flow",
      "Public marketing website",
    ],
  },
  {
    phase: "Phase F: Growth & Scaling",
    status: "Future",
    statusVariant: "outline",
    icon: <Scaling className="h-6 w-6 text-primary" />,
    description: "Expanding the ecosystem and user base beyond the initial launch.",
    features: [
      "Public API for integrations",
      "GitLab & Bitbucket support",
      "Advanced team collaboration features",
    ],
  },
  {
    phase: "Phase G & Beyond: Enterprise & AI Advisor",
    status: "Future",
    statusVariant: "outline",
    icon: <Building className="h-6 w-6 text-primary" />,
    description: "Becoming an indispensable tool for large engineering organizations and leadership.",
    features: [
      "Self-hosted Enterprise version",
      "Single Sign-On (SSO) integration",
      "CTO-level AI-powered advisory",
      "Plugin Marketplace (Jira, VS Code, etc.)",
    ],
  },
];

export default function RoadmapPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-headline font-bold">Product Roadmap</h1>
        <p className="text-muted-foreground">
          Our vision for the future of GitClarity. Follow our journey as we build the next generation of code analytics.
        </p>
      </div>
      <div className="space-y-8">
        {roadmapPhases.map((phase) => (
          <Card key={phase.phase}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  {phase.icon}
                  <CardTitle className="font-headline text-xl">{phase.phase}</CardTitle>
                </div>
                <Badge variant={phase.statusVariant as any}>{phase.status}</Badge>
              </div>
              <CardDescription className="pt-2">{phase.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {phase.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                    <span className="text-sm text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
