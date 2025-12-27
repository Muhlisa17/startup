"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, Video, MapPin, FileText, Star } from "lucide-react"

export default function ServiceHistoryPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h2 className="mb-2 text-3xl font-bold text-foreground">Xizmatlar Tarixi</h2>
          <p className="text-muted-foreground">Sizning barcha konsultatsiyalaringiz va uchrashuvlaringiz</p>
        </div>

        {/* Stats */}
        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardContent className="p-6">
              <div className="text-2xl font-bold text-foreground">15</div>
              <p className="text-sm text-muted-foreground">Jami xizmatlar</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="text-2xl font-bold text-foreground">12</div>
              <p className="text-sm text-muted-foreground">Yakunlangan</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="text-2xl font-bold text-foreground">3</div>
              <p className="text-sm text-muted-foreground">Rejalashtirilgan</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="text-2xl font-bold text-foreground">4.8</div>
              <p className="text-sm text-muted-foreground">O'rtacha reyting</p>
            </CardContent>
          </Card>
        </div>

        {/* History List */}
        <div className="space-y-4">
          <AppointmentCard
            providerName="Dr. Malika Karimova"
            specialty="Ginekolog"
            date="25 Dekabr 2024"
            time="14:00"
            type="online"
            status="upcoming"
          />

          <AppointmentCard
            providerName="Sevara Rahimova"
            specialty="Psixolog"
            date="20 Dekabr 2024"
            time="10:00"
            type="online"
            status="completed"
            rating={5}
          />

          <AppointmentCard
            providerName="Kamila Nurmatova"
            specialty="Yoga instruktori"
            date="18 Dekabr 2024"
            time="16:30"
            type="offline"
            status="completed"
            rating={5}
          />

          <AppointmentCard
            providerName="Dr. Nodira Rahimova"
            specialty="Endokrinolog"
            date="15 Dekabr 2024"
            time="11:00"
            type="offline"
            status="completed"
            rating={4}
          />

          <AppointmentCard
            providerName="Aziza Salimova"
            specialty="Fitness treneri"
            date="12 Dekabr 2024"
            time="09:00"
            type="online"
            status="completed"
            rating={5}
          />
        </div>
      </div>
    </DashboardLayout>
  )
}

function AppointmentCard({
  providerName,
  specialty,
  date,
  time,
  type,
  status,
  rating,
}: {
  providerName: string
  specialty: string
  date: string
  time: string
  type: "online" | "offline"
  status: "upcoming" | "completed" | "cancelled"
  rating?: number
}) {
  return (
    <Card>
      <CardContent className="flex items-center gap-6 p-6">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-2xl font-bold text-primary">
          {providerName.charAt(0)}
        </div>

        <div className="flex-1">
          <h3 className="mb-1 font-semibold text-foreground">{providerName}</h3>
          <p className="mb-2 text-sm text-muted-foreground">{specialty}</p>
          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              {date}
            </div>
            <div className="flex items-center gap-1">{time}</div>
            <div className="flex items-center gap-1">
              {type === "online" ? <Video className="h-4 w-4" /> : <MapPin className="h-4 w-4" />}
              {type === "online" ? "Onlayn" : "Offline"}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {status === "completed" && rating && (
            <div className="flex items-center gap-1">
              <Star className="h-4 w-4 fill-primary text-primary" />
              <span className="font-medium">{rating}</span>
            </div>
          )}

          <Badge
            variant={status === "upcoming" ? "default" : status === "completed" ? "secondary" : "destructive"}
            className="capitalize"
          >
            {status === "upcoming" ? "Rejalashtirilgan" : status === "completed" ? "Yakunlangan" : "Bekor qilingan"}
          </Badge>

          {status === "completed" && (
            <Button variant="outline" size="sm" className="gap-2 bg-transparent">
              <FileText className="h-4 w-4" />
              Hisobot
            </Button>
          )}

          {status === "upcoming" && <Button size="sm">Qo'shilish</Button>}
        </div>
      </CardContent>
    </Card>
  )
}
