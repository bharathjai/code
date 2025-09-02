
"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Code, LogOut, User, Trophy, LayoutDashboard, Users } from "lucide-react";

import { useUser } from "@/context/UserContext";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function Header({ disabled = false }: { disabled?: boolean }) {
  const { user, setUser } = useUser();
  const router = useRouter();
  const pathname = usePathname();

  const handleLogout = () => {
    setUser(null);
    router.push("/");
  };
  
  const navLinks = [
    { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/leaderboard", label: "Leaderboard", icon: Trophy },
    { href: "/team", label: "Team", icon: Users },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center">
        <div className="mr-4 flex items-center">
          <Link href="/dashboard" className={cn("mr-6 flex items-center space-x-2", disabled && "pointer-events-none opacity-50")}>
            <Code className="h-6 w-6 text-primary" />
            <span className="font-bold font-headline sm:inline-block">
              BorderlandCoder
            </span>
          </Link>
          <nav className="flex items-center gap-4 text-sm lg:gap-6">
            {navLinks.map((link) => (
                <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "transition-colors hover:text-foreground/80 flex items-center gap-1",
                  pathname === link.href ? "text-foreground" : "text-foreground/60",
                  disabled && "pointer-events-none opacity-50"
                )}
              >
                <link.icon className="h-4 w-4" />
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex flex-1 items-center justify-end space-x-2">
          {user && (
            <div className="flex items-center gap-4">
              <div className="text-sm text-muted-foreground hidden sm:block">
                <span className="font-semibold text-foreground">{user.username}</span> ({user.teamName})
              </div>
               <Button variant="ghost" size="icon" onClick={handleLogout} aria-label="Logout" disabled={disabled}>
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
