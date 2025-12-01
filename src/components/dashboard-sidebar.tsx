'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { Icons } from '@/components/icons';
import {
  Home,
  GitMerge,
  Bot,
  Users,
  Settings,
  LogOut,
  Map,
  DollarSign,
} from 'lucide-react';
import { UserNav } from './user-nav';

const menuItems = [
  { href: '/dashboard', label: 'Overview', icon: Home },
  { href: '/dashboard/repositories', label: 'Repositories', icon: GitMerge },
  { href: '/dashboard/insights', label: 'AI Insights', icon: Bot },
  { href: '/dashboard/team', label: 'Team', icon: Users },
  { href: '/dashboard/roadmap', label: 'Roadmap', icon: Map },
  { href: '/dashboard/valuation', label: 'Valuation', icon: DollarSign },
  { href: '/dashboard/settings', label: 'Settings', icon: Settings },
];

export default function DashboardSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar
      className="border-r"
      collapsible="icon"
      variant="sidebar"
    >
      <SidebarHeader className="h-20 flex items-center justify-center">
        <Link
          href="/dashboard"
          className="flex items-center gap-2 font-bold text-lg"
        >
          <Icons.logo className="h-6 w-6" />
          <span className="font-headline text-primary-foreground group-data-[collapsible=icon]:hidden">
            GitClarity
          </span>
        </Link>
      </SidebarHeader>
      <SidebarContent className="p-2">
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                isActive={pathname === item.href}
                tooltip={{ children: item.label, side: 'right' }}
              >
                <Link href={item.href}>
                  <item.icon />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="p-4 group-data-[collapsible=icon]:p-2 group-data-[collapsible=icon]:hidden">
        <div className="p-4 rounded-lg bg-accent text-accent-foreground">
          <h3 className="font-headline text-sm font-semibold">AI Code Review</h3>
          <p className="text-xs text-muted-foreground mt-1 mb-3">Upgrade to Pro to unlock automated code review summaries.</p>
          <Button size="sm" className="w-full">Upgrade</Button>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
