"use client"

import type React from "react"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/contexts/auth-context"
import { Calendar, Heart, Brain, Activity, TrendingUp, Clock, CheckCircle2, Users } from "lucide-react"
import Link from "next/link"

export default function DashboardPage() {
  const { user } = useAuth()

  if (user?.role === "admin") {
    return (
      <DashboardLayout>
        <AdminDashboard />
      </DashboardLayout>
    )
  }

  if (user?.role === "provider") {
    return (
      <DashboardLayout>
        <ProviderDashboard />
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout>
      <ClientDashboard />
    </DashboardLayout>
  )
}

function ClientDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="mb-2 text-3xl font-bold text-foreground">Xush kelibsiz!</h2>
        <p className="text-muted-foreground">Bu sizning shaxsiy dashboard sahifangiz</p>
      </div>

      {/* Quick Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={<Calendar className="h-5 w-5" />} title="Keyingi konsultatsiya" value="3 kun" />
        <StatCard icon={<CheckCircle2 className="h-5 w-5" />} title="Yakunlangan" value="12" />
        <StatCard icon={<Clock className="h-5 w-5" />} title="Rejalashtirilgan" value="3" />
        <StatCard icon={<TrendingUp className="h-5 w-5" />} title="Umumiy xizmatlar" value="15" />
      </div>

      {/* Quick Actions */}
      <div>
        <h3 className="mb-4 text-xl font-semibold text-foreground">Tez amallar</h3>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <ActionCard
            icon={<Heart className="h-6 w-6" />}
            title="Shifokor bilan maslahatlashish"
            description="Professional shifokorlar bilan onlayn yoki offline uchrashuv"
            href="/doctors"
          />
          <ActionCard
            icon={<Brain className="h-6 w-6" />}
            title="Psixolog qabuli"
            description="Shaxsiy va oilaviy masalalar bo'yicha yordam"
            href="/psychologists"
          />
          <ActionCard
            icon={<Activity className="h-6 w-6" />}
            title="Yoga va Fitness"
            description="Jismoniy sog'liqni mustahkamlash darslari"
            href="/fitness"
          />
        </div>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Oxirgi faoliyat</CardTitle>
          <CardDescription>Sizning so'nggi xizmatlaringiz va uchrashuvlaringiz</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <ActivityItem title="Dr. Malika Karimova bilan konsultatsiya" date="20 Dekabr 2024" status="Yakunlangan" />
            <ActivityItem title="Yoga darsi" date="18 Dekabr 2024" status="Yakunlangan" />
            <ActivityItem title="Psixolog Sevara Rahimova" date="25 Dekabr 2024" status="Rejalashtirilgan" />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function ProviderDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="mb-2 text-3xl font-bold text-foreground">Provider Dashboard</h2>
        <p className="text-muted-foreground">Manage your appointments and track your performance</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={<Calendar className="h-5 w-5" />} title="Today's Appointments" value="5" />
        <StatCard icon={<CheckCircle2 className="h-5 w-5" />} title="Completed This Month" value="48" />
        <StatCard icon={<TrendingUp className="h-5 w-5" />} title="Rating" value="4.8" />
        <StatCard icon={<Clock className="h-5 w-5" />} title="Hours This Week" value="32" />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Upcoming Appointments</CardTitle>
          <CardDescription>Your scheduled consultations for today</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <ActivityItem title="Consultation with Dilnoza A." date="Today, 10:00 AM" status="Upcoming" />
            <ActivityItem title="Consultation with Sevara K." date="Today, 2:00 PM" status="Upcoming" />
            <ActivityItem title="Consultation with Malika T." date="Today, 4:30 PM" status="Upcoming" />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function AdminDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="mb-2 text-3xl font-bold text-foreground">Admin Dashboard</h2>
        <p className="text-muted-foreground">Platform overview and analytics</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={<Users className="h-5 w-5" />} title="Total Users" value="1,234" />
        <StatCard icon={<Heart className="h-5 w-5" />} title="Active Providers" value="56" />
        <StatCard icon={<Calendar className="h-5 w-5" />} title="Appointments Today" value="89" />
        <StatCard icon={<TrendingUp className="h-5 w-5" />} title="Revenue This Month" value="$12,450" />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Recent Users</CardTitle>
            <CardDescription>Latest user registrations</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <ActivityItem title="Dilnoza A. - Client" date="2 hours ago" status="Active" />
              <ActivityItem title="Dr. Malika K. - Provider" date="5 hours ago" status="Active" />
              <ActivityItem title="Sevara R. - Client" date="1 day ago" status="Active" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Popular Services</CardTitle>
            <CardDescription>Most booked services this week</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <ActivityItem title="Doctor Consultations" date="234 bookings" status="" />
              <ActivityItem title="Psychology Sessions" date="156 bookings" status="" />
              <ActivityItem title="Yoga Classes" date="98 bookings" status="" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function StatCard({ icon, title, value }: { icon: React.ReactNode; title: string; value: string }) {
  return (
    <Card>
      <CardContent className="flex items-center gap-4 p-6">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">{icon}</div>
        <div>
          <p className="text-sm text-muted-foreground">{title}</p>
          <p className="text-2xl font-bold text-foreground">{value}</p>
        </div>
      </CardContent>
    </Card>
  )
}

function ActionCard({
  icon,
  title,
  description,
  href,
}: {
  icon: React.ReactNode
  title: string
  description: string
  href: string
}) {
  return (
    <Card className="transition-all hover:shadow-lg">
      <CardContent className="p-6">
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
          {icon}
        </div>
        <h4 className="mb-2 font-semibold text-foreground">{title}</h4>
        <p className="mb-4 text-sm text-muted-foreground">{description}</p>
        <Button asChild className="w-full">
          <Link href={href}>Tanlash</Link>
        </Button>
      </CardContent>
    </Card>
  )
}

function ActivityItem({ title, date, status }: { title: string; date: string; status: string }) {
  return (
    <div className="flex items-center justify-between border-b border-border pb-4 last:border-0 last:pb-0">
      <div>
        <p className="font-medium text-foreground">{title}</p>
        <p className="text-sm text-muted-foreground">{date}</p>
      </div>
      {status && (
        <span
          className={`rounded-full px-3 py-1 text-xs font-medium ${
            status === "Yakunlangan" || status === "Active"
              ? "bg-secondary/20 text-secondary-foreground"
              : status === "Rejalashtirilgan" || status === "Upcoming"
                ? "bg-primary/20 text-primary"
                : "bg-muted text-muted-foreground"
          }`}
        >
          {status}
        </span>
      )}
    </div>
  )
}
