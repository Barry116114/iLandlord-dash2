"use client";

import type React from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import {
  Home as HomeIcon,
  Building,
  Users,
  FileText,
  Settings,
  Menu,
  X,
  Wifi,
  Banknote,
  User,
  Wrench,
  Folder,
  ChevronDown,
  ChevronRight,
} from "lucide-react";
import { useState, useEffect } from "react";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isPortfolioOpen, setIsPortfolioOpen] = useState(true);

  // Top nav items (no Portfolio there)
  const topNavItems = [
    { path: "/dashboard", label: "Dashboard", icon: HomeIcon },
  ];

  // Sidebar nav items
  const sidebarNavItems = [
    { path: "/dashboard", label: "Dashboard", icon: HomeIcon },
    { path: "/hq", label: "HQ", icon: HomeIcon },
    { path: "/maintenance", label: "Maintenance", icon: Wrench },
    { path: "/rents", label: "Rents", icon: Banknote },
    {
      label: "Portfolio",
      icon: Folder,
      children: [
        { path: "/owners", label: "Owners", icon: User },
        { path: "/properties", label: "Properties", icon: Building },
        { path: "/leases", label: "Leases", icon: FileText },
        { path: "/tenants", label: "Tenants", icon: Users },
      ],
    },
    { path: "/payments", label: "Payments", icon: Banknote },
    { path: "/smart-building", label: "Smart Building", icon: Wifi },
    { path: "/settings", label: "Settings", icon: Settings },
    { path: "/contacts", label: "Contacts", icon: Users },
  ];

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, []);

  const handleLogout = () => {
    router.push("/");
  };

  const isActive = (path: string) =>
    pathname === path || pathname === `${path}/`;

  return (
    <div className="min-h-screen bg-zinc-50 flex flex-col">
      {/* Top Navigation */}
      <header className="bg-white border-b border-zinc-200 sticky top-0 z-30">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center">
              <Link href="/dashboard" className="flex items-center">
                <Logo />
              </Link>
            </div>

            {/* Desktop Top Nav */}
            <div className="hidden md:flex items-center space-x-4">
              {topNavItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.path}
                    href={item.path}
                    className={`text-sm font-medium transition-colors ${
                      isActive(item.path)
                        ? "text-primary"
                        : "text-muted-foreground hover:text-primary"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <div className="flex items-center space-x-2">
                <Link href="/settings">
                  <Button
                    variant="ghost"
                    size="sm"
                    className={`p-0 h-auto ${
                      isActive("/settings") ? "text-primary" : ""
                    }`}
                  >
                    <Settings className="h-4 w-4 mr-2" />
                    Settings
                  </Button>
                </Link>
                <Button variant="outline" size="sm" onClick={handleLogout}>
                  Log out
                </Button>
              </div>
            </div>

            {/* Mobile menu toggle */}
            <button
              className="md:hidden p-2 rounded-md"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Nav Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-20 bg-white pt-16 overflow-y-auto">
          <nav className="px-4 py-6 space-y-4">
            {sidebarNavItems.map((item) => {
              if (item.children) {
                return (
                  <div key={item.label}>
                    <button
                      onClick={() => setIsPortfolioOpen(!isPortfolioOpen)}
                      className="flex items-center justify-between w-full py-3 px-4 rounded-md text-muted-foreground hover:bg-zinc-100"
                    >
                      <div className="flex items-center">
                        <item.icon className="h-5 w-5 mr-3" />
                        {item.label}
                      </div>
                      {isPortfolioOpen ? (
                        <ChevronDown className="h-4 w-4" />
                      ) : (
                        <ChevronRight className="h-4 w-4" />
                      )}
                    </button>
                    {isPortfolioOpen && (
                      <div className="pl-8 mt-2 space-y-2">
                        {item.children.map((sub) => (
                          <Link
                            key={sub.path}
                            href={sub.path}
                            className={`flex items-center py-2 px-3 rounded-md ${
                              isActive(sub.path)
                                ? "bg-primary/10 text-primary"
                                : "text-muted-foreground hover:bg-zinc-100"
                            }`}
                          >
                            <sub.icon className="h-4 w-4 mr-2" />
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              } else {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.path}
                    href={item.path}
                    className={`flex items-center py-3 px-4 rounded-md ${
                      isActive(item.path)
                        ? "bg-primary/10 text-primary"
                        : "text-muted-foreground hover:bg-zinc-100"
                    }`}
                  >
                    <Icon className="h-5 w-5 mr-3" />
                    {item.label}
                  </Link>
                );
              }
            })}
            <Button
              className="w-full justify-start"
              variant="outline"
              onClick={handleLogout}
            >
              Log out
            </Button>
          </nav>
        </div>
      )}

      <div className="flex flex-1">
        {/* Sidebar (desktop only) */}
        <aside className="hidden md:flex w-52 flex-col space-y-2 bg-white border-r border-zinc-200 p-4">
          {sidebarNavItems.map((item) => {
            if (item.children) {
              return (
                <div key={item.label}>
                  <button
                    onClick={() => setIsPortfolioOpen(!isPortfolioOpen)}
                    className={`flex items-center justify-between w-full px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      isPortfolioOpen
                        ? "text-primary"
                        : "text-muted-foreground hover:bg-zinc-100"
                    }`}
                  >
                    <div className="flex items-center">
                      <item.icon className="h-4 w-4 mr-2" />
                      {item.label}
                    </div>
                    {isPortfolioOpen ? (
                      <ChevronDown className="h-4 w-4" />
                    ) : (
                      <ChevronRight className="h-4 w-4" />
                    )}
                  </button>
                  {isPortfolioOpen && (
                    <div className="pl-6 mt-1 space-y-1">
                      {item.children.map((sub) => (
                        <Link
                          key={sub.path}
                          href={sub.path}
                          className={`flex items-center px-3 py-2 rounded-md text-sm transition-colors ${
                            isActive(sub.path)
                              ? "bg-zinc-100 text-primary"
                              : "text-muted-foreground hover:bg-zinc-100"
                          }`}
                        >
                          <sub.icon className="h-4 w-4 mr-2" />
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            } else {
              const Icon = item.icon;
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActive(item.path)
                      ? "bg-zinc-100 text-primary"
                      : "text-muted-foreground hover:bg-zinc-100"
                  }`}
                >
                  <Icon className="h-4 w-4 mr-2" />
                  {item.label}
                </Link>
              );
            }
          })}
        </aside>

        {/* Page Content */}
        <main className="flex-1 p-4">{children}</main>
      </div>
    </div>
  );
}
