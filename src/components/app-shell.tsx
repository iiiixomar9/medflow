"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, BookOpen, Sparkles, Timer, MoreHorizontal, Menu } from "@/components/icons";
import { useState } from "react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", label: "Home", icon: Home },
  { href: "/study", label: "Study", icon: BookOpen },
  { href: "/ai", label: "AI", icon: Sparkles },
  { href: "/focus", label: "Focus", icon: Timer },
  { href: "/more", label: "More", icon: MoreHorizontal },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="flex min-h-screen bg-background">
      <aside className={cn("hidden md:flex flex-col border-r border-border bg-card/50 backdrop-blur-sm transition-all duration-200", sidebarOpen ? "w-60" : "w-[72px]")}>
        <div className="flex items-center justify-between h-14 px-4 border-b border-border">
          <span className={cn("font-semibold text-lg tracking-tight", !sidebarOpen && "hidden")}>MedFlow</span>
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-1.5 rounded-lg hover:bg-muted text-muted-foreground">
            <Menu className="h-4 w-4" />
          </button>
        </div>
        <nav className="flex-1 p-2 space-y-0.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
            return (
              <Link key={item.href} href={item.href} className={cn("flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors", active ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:bg-muted hover:text-foreground")}>
                <Icon className="h-[18px] w-[18px] shrink-0" />
                <span className={cn(!sidebarOpen && "hidden")}>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </aside>

      <main className="flex-1 flex flex-col min-h-screen">
        <div className="flex-1 px-4 py-5 md:px-8 md:py-6">{children}</div>
        <nav className="md:hidden fixed bottom-0 inset-x-0 border-t border-border bg-card/95 backdrop-blur-md safe-area-pb">
          <div className="flex justify-around items-center h-16 px-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
              return (
                <Link key={item.href} href={item.href} className={cn("flex flex-col items-center justify-center gap-0.5 px-3 py-2 rounded-xl text-[10px] font-medium min-w-[60px]", active ? "text-primary" : "text-muted-foreground")}>
                  <Icon className="h-5 w-5" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>
        </nav>
      </main>
    </div>
  );
}
