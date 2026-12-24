"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import * as React from "react";

import { Icons } from "@/components/common/icons";
import { ModeToggle } from "@/components/common/mode-toggle";
import { SignatureMark } from "@/components/common/signature-mark";
import { Button } from "@/components/ui/button";
import { NavItem } from "@/config/routes";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

interface SiteHeaderProps {
  items: NavItem[];
}

export function SiteHeader({ items }: SiteHeaderProps) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isBlogs = pathname.startsWith("/blogs");

  const [activeSection, setActiveSection] = React.useState<string>("");
  const [mobileOpen, setMobileOpen] = React.useState(false);

  // Close mobile menu when route changes
  React.useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Close mobile menu on Escape
  React.useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  // Scrollspy: native :target-current CSS handles styling in modern Chromium;
  // IntersectionObserver + scrollend keeps aria-current="true" accurate everywhere.
  React.useEffect(() => {
    if (!isHome) {
      setActiveSection("");
      return;
    }

    const sectionIds = items
      .map((item) => item.sectionId)
      .filter((id): id is string => Boolean(id));

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              a.boundingClientRect.top - b.boundingClientRect.top
          );

        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-20% 0px -65% 0px",
        threshold: 0,
      }
    );

    elements.forEach((el) => observer.observe(el));

    const handleScrollTop = () => {
      if (window.scrollY < 120) {
        setActiveSection("");
      }
    };
    window.addEventListener("scroll", handleScrollTop, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScrollTop);
    };
  }, [isHome, items]);

  const getHref = (item: NavItem) => {
    if (isHome && item.sectionId) {
      return `#${item.sectionId}`;
    }
    return item.href;
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur-sm">
      <a
        href="#main-content"
        className="visually-hidden fixed left-3 top-3 z-50 rounded-md border bg-background px-3 py-2 text-sm font-medium text-foreground shadow-sm"
      >
        Skip to main content
      </a>

      <div className="mx-auto flex h-14 max-w-4xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          aria-label={`${siteConfig.authorName} — Home`}
          className="flex shrink-0 items-center transition-opacity hover:opacity-80"
        >
          <SignatureMark className="h-7 w-auto sm:h-8" priority />
        </Link>

        {/* Desktop Single-Row Navigation */}
        <nav
          aria-label="Primary"
          className={cn(
            "hidden items-center gap-0.5 md:flex lg:gap-1",
            isHome && "scrollspy-nav"
          )}
        >
          {items.map((item) => {
            const isCurrent =
              isHome && Boolean(item.sectionId) && activeSection === item.sectionId;
            const classes = cn(
              "rounded-md px-2 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground lg:px-2.5",
              isCurrent && "bg-secondary text-foreground"
            );

            if (isHome && item.sectionId) {
              return (
                <a
                  key={item.title}
                  href={`#${item.sectionId}`}
                  aria-current={isCurrent ? "true" : undefined}
                  className={classes}
                >
                  {item.title}
                </a>
              );
            }

            return (
              <Link
                key={item.title}
                href={getHref(item)}
                aria-current={isCurrent ? "true" : undefined}
                className={classes}
              >
                {item.title}
              </Link>
            );
          })}
          <Link
            href="/blogs"
            aria-current={isBlogs ? "page" : undefined}
            className={cn(
              "ml-1 rounded-md px-2.5 py-1.5 font-mono text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
              isBlogs && "bg-secondary text-foreground"
            )}
          >
            /blogs
          </Link>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-1">
          <ModeToggle />

          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="h-9 w-9 md:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-primary-nav"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? (
              <Icons.close className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Icons.menu className="h-4 w-4" aria-hidden="true" />
            )}
          </Button>
        </div>
      </div>

      {/* Mobile Collapsible Navigation */}
      {mobileOpen ? (
        <nav
          id="mobile-primary-nav"
          aria-label="Mobile"
          className="border-t bg-background px-4 py-3 md:hidden"
        >
          <ul className="grid grid-cols-2 gap-1.5">
            {items.map((item) => {
              const isCurrent =
                isHome &&
                Boolean(item.sectionId) &&
                activeSection === item.sectionId;
              const classes = cn(
                "flex min-h-[40px] items-center rounded-md px-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
                isCurrent && "bg-secondary text-foreground"
              );

              if (isHome && item.sectionId) {
                return (
                  <li key={item.title}>
                    <a
                      href={`#${item.sectionId}`}
                      aria-current={isCurrent ? "true" : undefined}
                      onClick={() => setMobileOpen(false)}
                      className={classes}
                    >
                      {item.title}
                    </a>
                  </li>
                );
              }

              return (
                <li key={item.title}>
                  <Link
                    href={getHref(item)}
                    aria-current={isCurrent ? "true" : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={classes}
                  >
                    {item.title}
                  </Link>
                </li>
              );
            })}
            <li>
              <Link
                href="/blogs"
                aria-current={isBlogs ? "page" : undefined}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "flex min-h-[40px] items-center rounded-md px-3 font-mono text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
                  isBlogs && "bg-secondary text-foreground"
                )}
              >
                /blogs
              </Link>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
