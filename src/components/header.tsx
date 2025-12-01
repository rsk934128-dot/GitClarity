import { SidebarTrigger } from '@/components/ui/sidebar';
import { UserNav } from './user-nav';
import { getSession } from '@/lib/session';

export default async function Header() {
  const user = await getSession();

  return (
    <header className="sticky top-0 z-30 flex h-20 items-center gap-4 border-b bg-background/80 backdrop-blur-sm px-4 sm:px-6 lg:px-8">
      <div className="lg:hidden">
        <SidebarTrigger />
      </div>
      <div className="flex-1">
        {/* Can add breadcrumbs or page title here */}
      </div>
      {user && <UserNav user={user} />}
    </header>
  );
}
