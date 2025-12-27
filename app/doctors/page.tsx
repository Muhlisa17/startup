"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { ProviderCard } from "@/components/provider-card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { doctors } from "@/lib/mock-data"
import { Search, Filter } from "lucide-react"

export default function DoctorsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h2 className="mb-2 text-3xl font-bold text-foreground">Shifokorlar</h2>
          <p className="text-muted-foreground">Professional shifokorlar bilan onlayn va offline maslahatlashuvlar</p>
        </div>

        {/* Search and Filter */}
        <div className="flex gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Shifokor yoki mutaxassislikni qidirish..." className="pl-10" />
          </div>
          <Button variant="outline" className="gap-2 bg-transparent">
            <Filter className="h-4 w-4" />
            Filtr
          </Button>
        </div>

        {/* Providers Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
          {doctors.map((doctor) => (
            <ProviderCard key={doctor.id} provider={doctor} />
          ))}
        </div>
      </div>
    </DashboardLayout>
  )
}
