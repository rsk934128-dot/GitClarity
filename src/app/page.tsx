import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Github, BarChart, Bot, Zap } from 'lucide-react';
import { Icons } from '@/components/icons';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="container mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg">
          <Icons.logo className="h-6 w-6 text-primary" />
          <span className="font-headline">GitClarity</span>
        </Link>
        <Button asChild variant="ghost">
          <Link href="/api/auth/github/login">
            Login
          </Link>
        </Button>
      </header>
      <main className="flex-1">
        {/* Hero Section */}
        <section className="text-center container mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-headline font-bold tracking-tighter mb-4 bg-gradient-to-r from-primary via-sky-400 to-sky-600 text-transparent bg-clip-text">
              Codebase Clarity, AI-Powered.
            </h1>
            <p className="max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground mb-8">
              GitClarity uses AI to deliver powerful repository analytics, team performance tracking, and automated code review summaries.
            </p>
            <Button size="lg" asChild>
              <Link href="/api/auth/github/login">
                <Github className="mr-2 h-5 w-5" />
                Get Started with GitHub
              </Link>
            </Button>
          </div>
        </section>

        {/* Features Section */}
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-24 bg-card/50 rounded-t-3xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-headline font-bold">Your Engineering Co-Pilot</h2>
            <p className="max-w-xl mx-auto text-muted-foreground mt-2">
              From repository health to team productivity, get the insights you need to ship faster.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="p-8 bg-card rounded-lg shadow-sm text-center">
              <div className="inline-block p-4 bg-primary/10 text-primary rounded-full mb-4">
                <BarChart className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-headline font-semibold mb-2">Repo Health Analysis</h3>
              <p className="text-muted-foreground">
                Analyze code quality, commit frequency, and other metrics to understand repository health at a glance.
              </p>
            </div>
            <div className="p-8 bg-card rounded-lg shadow-sm text-center">
              <div className="inline-block p-4 bg-primary/10 text-primary rounded-full mb-4">
                <Bot className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-headline font-semibold mb-2">AI-Powered Insights</h3>
              <p className="text-muted-foreground">
                Leverage AI to get summaries of code reviews, productivity trends, and actionable suggestions.
              </p>
            </div>
            <div className="p-8 bg-card rounded-lg shadow-sm text-center">
               <div className="inline-block p-4 bg-primary/10 text-primary rounded-full mb-4">
                <Zap className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-headline font-semibold mb-2">Real-Time GitHub Insights</h3>
              <p className="text-muted-foreground">
                Get real-time insights into your repositories to quickly identify and address potential issues.
              </p>
            </div>
          </div>
        </section>
      </main>
      <footer className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-muted-foreground text-sm">
        © {new Date().getFullYear()} GitClarity. All rights reserved.
      </footer>
    </div>
  );
}
