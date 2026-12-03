"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FileText, Images, Inbox, LayoutDashboard } from "lucide-react";

const items = [
  { href: "/secured/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/secured/admin/posts", label: "Blog posts", icon: FileText },
  { href: "/secured/admin/gallery", label: "Gallery", icon: Images },
  { href: "/secured/admin/inbox", label: "Inbox", icon: Inbox },
] as const;

export function AdminNav({ newCount }: { newCount: number }) {
  const pathname = usePathname();
  return (
    <nav aria-label="Admin">
      <ul className="flex gap-1 overflow-x-auto lg:flex-col">
        {items.map(({ href, label, icon: Icon }) => {
          const active = href === "/secured/admin" ? pathname === href : pathname.startsWith(href);
          return (
            <li key={href} className="shrink-0">
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-slate-100 hover:bg-white/10 aria-[current=page]:bg-white/15 aria-[current=page]:text-white"
              >
                <Icon aria-hidden="true" className="size-4 text-gold" />
                {label}
                {href === "/secured/admin/inbox" && newCount > 0 && (
                  <span className="ml-auto rounded-full bg-gold px-2 py-0.5 text-xs font-bold text-navy-950">
                    {newCount}
                    <span className="sr-only"> new</span>
                  </span>
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
