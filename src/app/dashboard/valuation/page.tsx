import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DollarSign, Rocket,TrendingUp, CircleCheck } from "lucide-react";

const valuationTiers = [
    {
        title: "Current State (Pre-Revenue Prototype)",
        price: "$2,500 – $6,000 USD",
        bdt_price: "৩,০০,০০০ – ৭,০০,০০০ টাকা",
        features: [
            "GitHub OAuth & Repo Sync",
            "Team & Basic Data View",
            "Professional UI/UX with Dark Mode",
            "Premium Landing Page",
            "Solid, AI-Ready Architecture",
        ],
        status: "Complete MVP",
        statusVariant: "secondary",
    },
    {
        title: "With Some Traction (20-100 User Signups)",
        price: "$4,000 – $12,000 USD",
        bdt_price: "৪,০০,০০০ – ১২,০০,০০০ টাকা",
        features: [
            "Proven user interest",
            "Initial user feedback collected",
            "Demonstrated market need",
        ],
        status: "Potential",
        statusVariant: "outline",
    },
    {
        title: "With Initial Revenue (MRR $200-$500)",
        price: "$10,000 – $25,000 USD",
        bdt_price: "১০,০০,০০০ – ২৫,০০,০০০ টাকা",
        features: [
            "Recurring revenue stream",
            "Validated business model",
            "Product-market fit indicators",
        ],
        status: "Potential",
        statusVariant: "outline",
    },
    {
        title: "With AI Analytics & Automation (Phase B+C)",
        price: "$25,000 – $80,000 USD",
        bdt_price: "২৫,০০,০০০ – ৮০,০০,০০০ টাকা",
        features: [
            "Core AI Analytics Engine",
            "Automated Code Insights",
            "Productivity Automation Features",
            "High-value 'AI Developer Tool' category",
        ],
        status: "Next Major Goal",
        statusVariant: "outline",
    },
];

export default function ValuationPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-headline font-bold">Project Valuation Analysis</h1>
        <p className="text-muted-foreground">
          An analysis of GitClarity's potential market value at different stages of development.
        </p>
      </div>
      <div className="space-y-8">
        {valuationTiers.map((tier) => (
          <Card key={tier.title} className="shadow-md hover:shadow-primary/20 transition-shadow">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-primary/10 rounded-lg">
                     <DollarSign className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="font-headline text-xl">{tier.title}</CardTitle>
                </div>
                <Badge variant={tier.statusVariant as any}>{tier.status}</Badge>
              </div>
               <CardDescription className="pt-4 flex flex-col sm:flex-row sm:items-center sm:gap-4">
                 <span className="text-2xl font-bold text-foreground">{tier.price}</span>
                 <span className="text-lg font-semibold text-primary"> (🇧🇩 {tier.bdt_price})</span>
              </CardDescription>
            </CardHeader>
            <CardContent>
               <h4 className="font-semibold mb-3 text-sm uppercase text-muted-foreground">Key Value Drivers:</h4>
              <ul className="space-y-3">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <CircleCheck className="h-4 w-4 text-green-500 flex-shrink-0" />
                    <span className="text-sm text-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
        <Card className="bg-primary/10 border-primary/20">
            <CardHeader>
                <div className="flex items-center gap-4">
                     <TrendingUp className="h-8 w-8 text-primary" />
                    <div>
                        <CardTitle className="font-headline text-xl">How to Increase Valuation</CardTitle>
                        <CardDescription>Actions to multiply the selling price.</CardDescription>
                    </div>
                </div>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
                <div className="space-y-1">
                    <p className="font-semibold">✔️ Buyer-Ready Documentation</p>
                    <p className="text-muted-foreground">Create a pitch deck, technical architecture summary, and deployment guide.</p>
                </div>
                <div className="space-y-1">
                    <p className="font-semibold">✔️ Demo & Marketing Materials</p>
                    <p className="text-muted-foreground">Produce a demo video script and a clear pricing page.</p>
                </div>
                 <div className="space-y-1">
                    <p className="font-semibold">✔️ Complete Phase-B (Analytics)</p>
                    <p className="text-muted-foreground">Building the core analytics engine is the single biggest value multiplier.</p>
                </div>
                 <div className="space-y-1">
                    <p className="font-semibold">✔️ Launch & Gain Traction</p>
                    <p className="text-muted-foreground">Even a small number of active users drastically increases perceived value.</p>
                </div>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
