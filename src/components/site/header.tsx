"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { mainNav } from "@content/site";
import { industries } from "@content/industries";
import { services } from "@content/services";
import { Logo } from "./logo";

/** Nav items that open a submenu, keyed by their href. */
const submenus: Record<string, { label: string; wide?: boolean; links: { href: string; label: string }[] }> = {
  "/services": {
    label: "services",
    links: services.map((s) => ({ href: `/services/${s.slug}`, label: s.title })),
  },
  "/industries": {
    label: "industries",
    wide: true,
    links: industries.map((i) => ({ href: `/industries/${i.slug}`, label: i.title })),
  },
};

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  /** href of the open desktop submenu, if any. */
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  /** href of the expanded mobile submenu, if any. */
  const [mobileSub, setMobileSub] = useState<string | null>(null);

  const openWrapRef = useRef<HTMLLIElement | null>(null);
  const openBtnRef = useRef<HTMLButtonElement | null>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const mobilePanelRef = useRef<HTMLDivElement>(null);

  const dropdownId = useId();
  const mobileMenuId = useId();
  const mobileSubId = useId();

  // Close menus on route change.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMobileOpen(false);
    setOpenMenu(null);
    setMobileSub(null);
  }

  const closeMobile = useCallback(() => {
    setMobileOpen(false);
    menuBtnRef.current?.focus();
  }, []);

  // Desktop dropdown: close on outside click / Escape.
  useEffect(() => {
    if (!openMenu) return;
    function onPointer(e: PointerEvent) {
      if (!openWrapRef.current?.contains(e.target as Node)) setOpenMenu(null);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpenMenu(null);
        openBtnRef.current?.focus();
      }
    }
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [openMenu]);

  // Mobile menu: Escape closes, focus is kept inside, page doesn't scroll behind.
  useEffect(() => {
    if (!mobileOpen) return;
    const panel = mobilePanelRef.current;
    const focusables = () =>
      Array.from(
        panel?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])") ?? [],
      ).filter((el) => el.offsetParent !== null);
    focusables()[0]?.focus();

    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        closeMobile();
        return;
      }
      if (e.key !== "Tab") return;
      const items = [menuBtnRef.current!, ...focusables()];
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileOpen, closeMobile]);

  return (
    <header className="surface-dark sticky top-0 z-40 border-b border-white/10 bg-navy-950/95 text-white backdrop-blur supports-[backdrop-filter]:bg-navy-950/85">
      <div className="container-site flex h-20 items-center lg:h-24 justify-between gap-4">
        <Logo size="header" />

        {/* Desktop navigation */}
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {mainNav.map((item) => {
              const sub = submenus[item.href];
              const linkClass =
                "relative px-3 py-2 text-[0.9375rem] font-medium text-slate-100/90 hover:text-white aria-[current=page]:text-white aria-[current=page]:after:absolute aria-[current=page]:after:inset-x-3 aria-[current=page]:after:-bottom-[calc(1.75rem+1px)] aria-[current=page]:after:h-0.5 aria-[current=page]:after:bg-accent";
              if (!sub) {
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isActive(pathname, item.href) ? "page" : undefined}
                      className={linkClass}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              }
              const open = openMenu === item.href;
              const menuId = `${dropdownId}-${sub.label}`;
              return (
                <li key={item.href} ref={open ? openWrapRef : undefined} className="relative">
                  <div className="flex items-center">
                    <Link
                      href={item.href}
                      aria-current={isActive(pathname, item.href) ? "page" : undefined}
                      className={linkClass}
                    >
                      {item.label}
                    </Link>
                    <button
                      ref={open ? openBtnRef : undefined}
                      type="button"
                      aria-expanded={open}
                      aria-controls={menuId}
                      onClick={() => setOpenMenu(open ? null : item.href)}
                      className="-ml-2 rounded p-1.5 text-slate-100 hover:text-accent"
                    >
                      <ChevronDown
                        aria-hidden="true"
                        className={`size-4 transition-transform ${open ? "rotate-180" : ""}`}
                      />
                      <span className="sr-only">Show {sub.label}</span>
                    </button>
                  </div>
                  <ul
                    id={menuId}
                    hidden={!open}
                    className={`absolute top-full left-0 mt-8 border border-white/10 border-t-2 border-t-accent bg-navy-900 py-2 shadow-2xl ${
                      sub.wide ? "grid w-[34rem] grid-cols-2" : "w-72"
                    }`}
                  >
                    {sub.links.map((l) => (
                      <li key={l.href}>
                        <Link
                          href={l.href}
                          onClick={() => setOpenMenu(null)}
                          aria-current={pathname === l.href ? "page" : undefined}
                          className="block px-4 py-2.5 text-sm text-slate-100 hover:bg-navy-800 hover:text-accent aria-[current=page]:text-accent"
                        >
                          {l.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/request-service" className="btn btn-accent hidden min-h-10 px-4 text-sm whitespace-nowrap sm:inline-flex">
            Request a Quote
          </Link>
          <button
            ref={menuBtnRef}
            type="button"
            aria-expanded={mobileOpen}
            aria-controls={mobileMenuId}
            onClick={() => (mobileOpen ? closeMobile() : setMobileOpen(true))}
            className="inline-flex size-11 items-center justify-center text-white hover:bg-white/10 lg:hidden"
          >
            {mobileOpen ? (
              <X aria-hidden="true" className="size-6" />
            ) : (
              <Menu aria-hidden="true" className="size-6" />
            )}
            <span className="sr-only">{mobileOpen ? "Close menu" : "Open menu"}</span>
          </button>
        </div>
      </div>

      {/* Mobile navigation */}
      <div
        ref={mobilePanelRef}
        id={mobileMenuId}
        hidden={!mobileOpen}
        className="absolute inset-x-0 top-full h-[calc(100dvh-5rem)] overflow-y-auto overscroll-contain border-t border-white/10 bg-navy-900 lg:hidden"
      >
        {/* Bottom padding leaves room when the top bar is still on screen. */}
        <nav aria-label="Mobile" className="container-site pt-4 pb-16">
          <ul className="flex flex-col">
            {mainNav.map((item) => (
              <li key={item.href} className="border-b border-white/10">
                {submenus[item.href] ? (
                  <>
                    <div className="flex items-center justify-between">
                      <Link
                        href={item.href}
                        aria-current={isActive(pathname, item.href) ? "page" : undefined}
                        className="block flex-1 py-3 text-lg font-medium aria-[current=page]:text-accent"
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        aria-expanded={mobileSub === item.href}
                        aria-controls={`${mobileSubId}-${submenus[item.href].label}`}
                        onClick={() => setMobileSub((o) => (o === item.href ? null : item.href))}
                        className="inline-flex size-11 items-center justify-center hover:bg-white/10"
                      >
                        <ChevronDown
                          aria-hidden="true"
                          className={`size-5 transition-transform ${mobileSub === item.href ? "rotate-180" : ""}`}
                        />
                        <span className="sr-only">Show {submenus[item.href].label}</span>
                      </button>
                    </div>
                    <ul
                      id={`${mobileSubId}-${submenus[item.href].label}`}
                      hidden={mobileSub !== item.href}
                      className="pb-3 pl-4"
                    >
                      {submenus[item.href].links.map((l) => (
                        <li key={l.href}>
                          <Link href={l.href} className="block py-2 text-mist hover:text-accent">
                            {l.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <Link
                    href={item.href}
                    aria-current={isActive(pathname, item.href) ? "page" : undefined}
                    className="block py-3 text-lg font-medium aria-[current=page]:text-accent"
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
          <Link href="/request-service" className="btn btn-accent mt-6 w-full">
            Request a Quote
          </Link>
        </nav>
      </div>
    </header>
  );
}
