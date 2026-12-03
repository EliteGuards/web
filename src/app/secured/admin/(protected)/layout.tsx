import Link from "next/link";
import { Suspense } from "react";
import { ExternalLink, LogOut } from "lucide-react";
import { logout } from "@/actions/auth";
import { AdminNav } from "@/components/admin/admin-nav";
import { Logo } from "@/components/site/logo";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { requireAdmin } from "@/lib/auth";
import { countNewSubmissions } from "@/lib/data/admin";

/**
 * Every page under here requires an admin. The static frame renders immediately;
 * the session check and page content stream inside <Suspense> (Cache Components
 * requires cookie reads to sit behind a boundary).
 */
export default function ProtectedLayout({ children }: LayoutProps<"/secured/admin">) {
  return (
    <div className="flex min-h-dvh flex-col lg:flex-row">
      <aside className="surface-dark bg-navy-950 text-white lg:sticky lg:top-0 lg:h-dvh lg:w-64 lg:shrink-0">
        <div className="flex items-center justify-between gap-4 px-4 py-4 lg:px-5 lg:py-6">
          <Logo size="md" />
        </div>
        <Suspense fallback={<NavSkeleton />}>
          <SidebarContent />
        </Suspense>
      </aside>
      <main id="main" className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-10 lg:py-10">
        <Suspense fallback={<PageSkeleton />}>
          <AdminGate>{children}</AdminGate>
        </Suspense>
      </main>
    </div>
  );
}

async function AdminGate({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  return <>{children}</>;
}

async function SidebarContent() {
  const { supabase, user } = await requireAdmin();
  const newCount = await countNewSubmissions(supabase);
  return (
    <div className="flex flex-col gap-4 px-2 pb-4 lg:h-[calc(100dvh-5.5rem)] lg:px-3">
      <AdminNav newCount={newCount} />
      <div className="flex flex-wrap items-center gap-2 border-t border-white/10 px-2 pt-4 lg:mt-auto lg:flex-col lg:items-stretch">
        <p className="truncate text-xs text-mist" title={user.email}>
          {user.email}
        </p>
        <Link href="/" target="_blank" className="inline-flex items-center gap-2 rounded px-2 py-1.5 text-sm text-slate-100 hover:bg-white/10">
          <ExternalLink aria-hidden="true" className="size-4" /> View site
          <span className="sr-only">(opens in a new tab)</span>
        </Link>
        <form action={logout}>
          <Button type="submit" variant="ghost" size="sm" className="w-full justify-start text-slate-100 hover:bg-white/10 hover:text-white">
            <LogOut aria-hidden="true" /> Sign out
          </Button>
        </form>
      </div>
    </div>
  );
}

function NavSkeleton() {
  return (
    <div className="space-y-2 px-4 pb-4">
      {Array.from({ length: 4 }).map((_, i) => (
        <Skeleton key={i} className="h-9 bg-white/10" />
      ))}
    </div>
  );
}

function PageSkeleton() {
  return (
    <div className="space-y-4" aria-busy="true" aria-label="Loading">
      <Skeleton className="h-9 w-56" />
      <Skeleton className="h-40 w-full" />
      <Skeleton className="h-64 w-full" />
    </div>
  );
}
