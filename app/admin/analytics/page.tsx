"use client"

import type React from "react"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { TrendingUp, TrendingDown, Users, DollarSign, Activity } from "lucide-react"
import {
  Line,
  LineChart,
  Bar,
  BarChart,
  Pie,
  PieChart,
  Cell,
  CartesianGrid,
  XAxis,
  YAxis,
  ResponsiveContainer,
} from "recharts"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart"

const userGrowthData = [
  { month: "Yan", users: 120 },
  { month: "Fev", users: 185 },
  { month: "Mar", users: 240 },
  { month: "Apr", users: 310 },
  { month: "May", users: 405 },
  { month: "Iyun", users: 520 },
  { month: "Iyul", users: 650 },
  { month: "Avg", users: 790 },
  { month: "Sen", users: 925 },
  { month: "Okt", users: 1050 },
  { month: "Noy", users: 1150 },
  { month: "Dek", users: 1234 },
]

const serviceDistribution = [
  { name: "Doctors", value: 45, fill: "hsl(var(--primary))" },
  { name: "Psychologists", value: 28, fill: "hsl(var(--secondary))" },
  { name: "Fitness", value: 18, fill: "hsl(var(--accent))" },
  { name: "Family", value: 9, fill: "hsl(var(--chart-4))" },
]

const hourlyBookings = [
  { hour: "08:00", bookings: 12 },
  { hour: "09:00", bookings: 25 },
  { hour: "10:00", bookings: 38 },
  { hour: "11:00", bookings: 42 },
  { hour: "12:00", bookings: 28 },
  { hour: "13:00", bookings: 15 },
  { hour: "14:00", bookings: 35 },
  { hour: "15:00", bookings: 45 },
  { hour: "16:00", bookings: 40 },
  { hour: "17:00", bookings: 32 },
  { hour: "18:00", bookings: 20 },
]

export default function AdminAnalyticsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="mb-2 text-3xl font-bold text-foreground">Analytics & Insights</h2>
            <p className="text-muted-foreground">Detailed platform performance metrics</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="bg-transparent">
              Export Report
            </Button>
            <Button>Generate Report</Button>
          </div>
        </div>

        {/* Key Insights */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <InsightCard
            icon={<TrendingUp className="h-5 w-5" />}
            title="User Growth"
            value="+45.2%"
            description="vs last month"
            trend="up"
          />
          <InsightCard
            icon={<Activity className="h-5 w-5" />}
            title="Booking Rate"
            value="87.5%"
            description="completion rate"
            trend="up"
          />
          <InsightCard
            icon={<DollarSign className="h-5 w-5" />}
            title="Avg Transaction"
            value="$142"
            description="per booking"
            trend="up"
          />
          <InsightCard
            icon={<Users className="h-5 w-5" />}
            title="Active Users"
            value="892"
            description="last 7 days"
            trend="up"
          />
        </div>

        {/* Charts Grid */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* User Growth */}
          <Card>
            <CardHeader>
              <CardTitle>User Growth Trend</CardTitle>
              <CardDescription>Total users over the last 12 months</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={{
                  users: {
                    label: "Users",
                    color: "hsl(var(--primary))",
                  },
                }}
                className="h-[300px]"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={userGrowthData}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                    <XAxis dataKey="month" className="text-xs" />
                    <YAxis className="text-xs" />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Line type="monotone" dataKey="users" stroke="hsl(var(--primary))" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>

          {/* Service Distribution */}
          <Card>
            <CardHeader>
              <CardTitle>Service Distribution</CardTitle>
              <CardDescription>Bookings by service type</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={{
                  value: {
                    label: "Percentage",
                  },
                }}
                className="h-[300px]"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={serviceDistribution}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                      label
                    >
                      {serviceDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} />
                      ))}
                    </Pie>
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <ChartLegend content={<ChartLegendContent />} />
                  </PieChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>
        </div>

        {/* Peak Hours */}
        <Card>
          <CardHeader>
            <CardTitle>Peak Booking Hours</CardTitle>
            <CardDescription>Hourly booking distribution</CardDescription>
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
                <BarChart data={hourlyBookings}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis dataKey="hour" className="text-xs" />
                  <YAxis className="text-xs" />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="bookings" fill="hsl(var(--accent))" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}

function InsightCard({
  icon,
  title,
  value,
  description,
  trend,
}: {
  icon: React.ReactNode
  title: string
  value: string
  description: string
  trend: "up" | "down"
}) {
  return (
    <Card>
      <CardContent className="p-6">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">{icon}</div>
          {trend === "up" ? (
            <TrendingUp className="h-4 w-4 text-secondary" />
          ) : (
            <TrendingDown className="h-4 w-4 text-destructive" />
          )}
        </div>
        <p className="mb-1 text-sm text-muted-foreground">{title}</p>
        <p className="mb-1 text-2xl font-bold text-foreground">{value}</p>
        <p className="text-xs text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  )
}
