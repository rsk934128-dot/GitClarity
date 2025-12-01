import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Github } from 'lucide-react';
import { Icons } from '@/components/icons';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="container mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg">
          <Icons.logo className="h-6 w-6" />
          <span className="font-headline">GitClarity</span>
        </Link>
        <Button asChild>
          <Link href="/api/auth/github/login">
            <Github className="mr-2 h-4 w-4" />
            Login with GitHub
          </Link>
        </Button>
      </header>
      <main className="flex-1 flex items-center justify-center">
        <section className="text-center container mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <h1 className="text-4xl md:text-6xl font-headline font-bold tracking-tighter mb-4">
            Understand your codebase like never before.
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
        </section>
      </main>
      <footer className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-muted-foreground text-sm">
        © {new Date().getFullYear()} GitClarity. All rights reserved.
      </footer>
    </div>
  );
}
