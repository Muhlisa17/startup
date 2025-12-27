"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { useAuth } from "@/contexts/auth-context"
import { useLocale } from "@/contexts/locale-context"
import { t } from "@/lib/i18n"
import {
  Home,
  Calendar,
  Heart,
  Brain,
  Activity,
  Baby,
  Users,
  BookOpen,
  User,
  History,
  Settings,
  LogOut,
  LayoutDashboard,
  BarChart3,
  UserCog,
} from "lucide-react"

const clientNavItems = [
  { href: "/dashboard", icon: Home, label: "nav.home" },
  { href: "/cycle-tracker", icon: Calendar, label: "nav.cycle-tracker" },
  { href: "/doctors", icon: Heart, label: "nav.doctors" },
  { href: "/psychologists", icon: Brain, label: "nav.psychologists" },
  { href: "/fitness", icon: Activity, label: "nav.fitness" },
  { href: "/pregnancy-tips", icon: Baby, label: "nav.pregnancy" },
  { href: "/family-counseling", icon: Users, label: "nav.family" },
  { href: "/health-library", icon: BookOpen, label: "nav.library" },
  { href: "/profile", icon: User, label: "nav.profile" },
  { href: "/service-history", icon: History, label: "nav.history" },
  { href: "/settings", icon: Settings, label: "nav.settings" },
]

const providerNavItems = [
  { href: "/dashboard", icon: LayoutDashboard, label: "nav.home" },
  { href: "/appointments", icon: Calendar, label: "Appointments" },
  { href: "/schedule", icon: Activity, label: "Schedule" },
  { href: "/earnings", icon: BarChart3, label: "Earnings" },
  { href: "/profile", icon: User, label: "nav.profile" },
  { href: "/settings", icon: Settings, label: "nav.settings" },
]

const adminNavItems = [
  { href: "/admin/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/admin/users", icon: Users, label: "Users" },
  { href: "/admin/providers", icon: UserCog, label: "Providers" },
  { href: "/admin/analytics", icon: BarChart3, label: "Analytics" },
  { href: "/admin/settings", icon: Settings, label: "Settings" },
]

export function Sidebar() {
  const pathname = usePathname()
  const { user, logout } = useAuth()
  const { locale } = useLocale()

  const navItems =
    user?.role === "admin" ? adminNavItems : user?.role === "provider" ? providerNavItems : clientNavItems

  return (
    <div className="flex h-full w-64 flex-col border-r border-border bg-sidebar">
      {/* Logo */}
      <div className="flex h-16 items-center gap-2 border-b border-sidebar-border px-6">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sidebar-primary">
          <Heart className="h-5 w-5 text-sidebar-primary-foreground" />
        </div>
        <span className="font-semibold text-sidebar-foreground">Ayollar Salomatligi</span>
      </div>

      {/* Navigation */}
      <ScrollArea className="flex-1 px-3 py-4">
        <nav className="space-y-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link key={item.href} href={item.href}>
                <Button
                  variant={isActive ? "secondary" : "ghost"}
                  className={cn(
                    "w-full justify-start gap-3",
                    isActive
                      ? "bg-sidebar-accent text-sidebar-accent-foreground"
                      : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                  )}
                >
                  <item.icon className="h-5 w-5" />
                  {item.label.startsWith("nav.") ? t(item.label, locale) : item.label}
                </Button>
              </Link>
            )
          })}
        </nav>
      </ScrollArea>

      {/* User Info & Logout */}
      <div className="border-t border-sidebar-border p-4">
        <div className="mb-3 flex items-center gap-3 px-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-sidebar-primary text-sidebar-primary-foreground">
            {user?.name?.charAt(0).toUpperCase() || "U"}
          </div>
          <div className="flex-1 overflow-hidden">
            <div className="truncate font-medium text-sidebar-foreground">{user?.name || "User"}</div>
            <div className="truncate text-xs text-sidebar-foreground/70">{user?.email}</div>
          </div>
        </div>
        <Button variant="ghost" className="w-full justify-start gap-3 text-sidebar-foreground" onClick={logout}>
          <LogOut className="h-5 w-5" />
          Chiqish
        </Button>
      </div>
    </div>
  )
}
