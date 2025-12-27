"use client"

import type React from "react"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, DollarSign, Calendar, UserCheck } from "lucide-react"
import { Area, AreaChart, Bar, BarChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

const revenueData = [
  { month: "Yan", revenue: 45000 },
  { month: "Fev", revenue: 52000 },
  { month: "Mar", revenue: 48000 },
  { month: "Apr", revenue: 61000 },
  { month: "May", revenue: 55000 },
  { month: "Iyun", revenue: 67000 },
  { month: "Iyul", revenue: 72000 },
  { month: "Avg", revenue: 68000 },
  { month: "Sen", revenue: 75000 },
  { month: "Okt", revenue: 82000 },
  { month: "Noy", revenue: 79000 },
  { month: "Dek", revenue: 88000 },
]

const appointmentsData = [
  { day: "Dush", count: 45 },
  { day: "Sesh", count: 52 },
  { day: "Chor", count: 49 },
  { day: "Pay", count: 58 },
  { day: "Juma", count: 42 },
  { day: "Shan", count: 38 },
  { day: "Yak", count: 25 },
]

const serviceData = [
  { service: "Shifokorlar", bookings: 234 },
  { service: "Psixologlar", bookings: 156 },
  { service: "Fitness", bookings: 98 },
  { service: "Oilaviy", bookings: 67 },
]

export default function AdminDashboardPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h2 className="mb-2 text-3xl font-bold text-foreground">Admin Dashboard</h2>
          <p className="text-muted-foreground">Platform performance and analytics overview</p>
        </div>

        {/* Key Metrics */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <MetricCard icon={<Users className="h-5 w-5" />} title="Total Users" value="1,234" change="+12.5%" positive />
          <MetricCard
            icon={<UserCheck className="h-5 w-5" />}
            title="Active Providers"
            value="56"
            change="+3"
            positive
          />
          <MetricCard
            icon={<Calendar className="h-5 w-5" />}
            title="Appointments Today"
            value="89"
            change="+18%"
            positive
          />
          <MetricCard
            icon={<DollarSign className="h-5 w-5" />}
            title="Monthly Revenue"
            value="$88,000"
            change="+11.2%"
            positive
          />
        </div>

        {/* Charts */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Revenue Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Revenue Overview</CardTitle>
              <CardDescription>Monthly revenue for the last 12 months</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={{
                  revenue: {
                    label: "Revenue",
                    color: "hsl(var(--primary))",
                  },
                }}
                className="h-[300px]"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={revenueData}>
                    <defs>
                      <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                    <XAxis dataKey="month" className="text-xs" />
                    <YAxis className="text-xs" />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Area
                      type="monotone"
                      dataKey="revenue"
                      stroke="hsl(var(--primary))"
                      fillOpacity={1}
                      fill="url(#colorRevenue)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>

          {/* Appointments Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Weekly Appointments</CardTitle>
              <CardDescription>Appointment distribution by day</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={{
                  count: {
                    label: "Appointments",
                    color: "hsl(var(--secondary))",
                  },
                }}
                className="h-[300px]"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={appointmentsData}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                    <XAxis dataKey="day" className="text-xs" />
                    <YAxis className="text-xs" />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar dataKey="count" fill="hsl(var(--secondary))" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>
        </div>

        {/* Service Popularity */}
        <Card>
          <CardHeader>
            <CardTitle>Service Popularity</CardTitle>
            <CardDescription>Most booked services this month</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                bookings: {
                  label: "Bookings",
                  color: "hsl(var(--accent))",
                },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={serviceData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis type="number" className="text-xs" />
                  <YAxis dataKey="service" type="category" className="text-xs" width={100} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="bookings" fill="hsl(var(--accent))" radius={[0, 8, 8, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Recent Users</CardTitle>
              <CardDescription>Latest user registrations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <UserItem name="Dilnoza A." role="Client" time="2 hours ago" />
                <UserItem name="Dr. Malika K." role="Provider - Doctor" time="5 hours ago" />
                <UserItem name="Sevara R." role="Client" time="1 day ago" />
                <UserItem name="Kamila N." role="Provider - Fitness" time="1 day ago" />
                <UserItem name="Aziza S." role="Client" time="2 days ago" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Top Providers</CardTitle>
              <CardDescription>Highest rated providers this month</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <ProviderItem name="Dr. Malika Karimova" specialty="Ginekolog" rating={4.9} bookings={45} />
                <ProviderItem name="Sevara Rahimova" specialty="Psixolog" rating={4.8} bookings={38} />
                <ProviderItem name="Kamila Nurmatova" specialty="Yoga" rating={4.9} bookings={32} />
                <ProviderItem name="Dr. Zilola Usmonova" specialty="Terapevt" rating={4.9} bookings={41} />
                <ProviderItem name="Aziza Salimova" specialty="Fitness" rating={4.8} bookings={28} />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}

function MetricCard({
  icon,
  title,
  value,
  change,
  positive,
}: {
  icon: React.ReactNode
  title: string
  value: string
  change: string
  positive: boolean
}) {
  return (
    <Card>
      <CardContent className="flex items-center gap-4 p-6">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">{icon}</div>
        <div className="flex-1">
          <p className="text-sm text-muted-foreground">{title}</p>
          <div className="flex items-baseline gap-2">
            <p className="text-2xl font-bold text-foreground">{value}</p>
            <span className={`text-xs font-medium ${positive ? "text-secondary" : "text-destructive"}`}>{change}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function UserItem({ name, role, time }: { name: string; role: string; time: string }) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 font-medium text-primary">
          {name.charAt(0)}
        </div>
        <div>
          <p className="font-medium text-foreground">{name}</p>
          <p className="text-sm text-muted-foreground">{role}</p>
        </div>
      </div>
      <p className="text-sm text-muted-foreground">{time}</p>
    </div>
  )
}

function ProviderItem({
  name,
  specialty,
  rating,
  bookings,
}: {
  name: string
  specialty: string
  rating: number
  bookings: number
}) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 font-medium text-primary">
          {name.charAt(0)}
        </div>
        <div>
          <p className="font-medium text-foreground">{name}</p>
          <p className="text-sm text-muted-foreground">{specialty}</p>
        </div>
      </div>
      <div className="text-right">
        <p className="font-medium text-foreground">{rating} ⭐</p>
        <p className="text-sm text-muted-foreground">{bookings} bookings</p>
      </div>
    </div>
  )
}
