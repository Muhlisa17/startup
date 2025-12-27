"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Search, Filter, Star } from "lucide-react"

const providers = [
  {
    id: 1,
    name: "Dr. Malika Karimova",
    specialty: "Ginekolog",
    rating: 4.9,
    bookings: 127,
    revenue: "$19,050",
    status: "active",
  },
  {
    id: 2,
    name: "Sevara Rahimova",
    specialty: "Psixolog",
    rating: 4.8,
    bookings: 156,
    revenue: "$20,280",
    status: "active",
  },
  {
    id: 3,
    name: "Kamila Nurmatova",
    specialty: "Yoga instruktori",
    rating: 4.9,
    bookings: 142,
    revenue: "$11,360",
    status: "active",
  },
  {
    id: 4,
    name: "Dr. Nodira Rahimova",
    specialty: "Endokrinolog",
    rating: 4.8,
    bookings: 89,
    revenue: "$10,680",
    status: "active",
  },
  {
    id: 5,
    name: "Aziza Salimova",
    specialty: "Fitness treneri",
    rating: 4.8,
    bookings: 87,
    revenue: "$6,090",
    status: "active",
  },
]

export default function AdminProvidersPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="mb-2 text-3xl font-bold text-foreground">Provider Management</h2>
            <p className="text-muted-foreground">Manage service providers and their performance</p>
          </div>
          <Button>Add Provider</Button>
        </div>

        {/* Stats */}
        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardContent className="p-6">
              <p className="text-sm text-muted-foreground">Total Providers</p>
              <p className="text-2xl font-bold text-foreground">56</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <p className="text-sm text-muted-foreground">Active</p>
              <p className="text-2xl font-bold text-foreground">52</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <p className="text-sm text-muted-foreground">Avg Rating</p>
              <p className="text-2xl font-bold text-foreground">4.8</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <p className="text-sm text-muted-foreground">Total Revenue</p>
              <p className="text-2xl font-bold text-foreground">$67,460</p>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filter */}
        <div className="flex gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Search providers..." className="pl-10" />
          </div>
          <Button variant="outline" className="gap-2 bg-transparent">
            <Filter className="h-4 w-4" />
            Filter
          </Button>
        </div>

        {/* Providers Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {providers.map((provider) => (
            <Card key={provider.id} className="transition-all hover:shadow-lg">
              <CardContent className="p-6">
                <div className="mb-4 flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-lg font-medium text-primary">
                      {provider.name.charAt(0)}
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">{provider.name}</h3>
                      <p className="text-sm text-muted-foreground">{provider.specialty}</p>
                    </div>
                  </div>
                  <Badge variant="secondary">{provider.status}</Badge>
                </div>

                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Rating</span>
                    <div className="flex items-center gap-1">
                      <Star className="h-3 w-3 fill-primary text-primary" />
                      <span className="font-medium text-foreground">{provider.rating}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Bookings</span>
                    <span className="font-medium text-foreground">{provider.bookings}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Revenue</span>
                    <span className="font-medium text-foreground">{provider.revenue}</span>
                  </div>
                </div>

                <div className="mt-4 flex gap-2">
                  <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                    View Details
                  </Button>
                  <Button size="sm" className="flex-1">
                    Manage
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  )
}
