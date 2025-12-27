"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Badge } from "@/components/ui/badge"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { CalendarIcon, TrendingUp, AlertCircle, Heart, Droplets } from "lucide-react"
import { format } from "date-fns"

export default function CycleTrackerPage() {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date())
  const [lastPeriodStart, setLastPeriodStart] = useState<Date>(new Date(2024, 11, 15))
  const [averageCycleLength] = useState(28)
  const [symptoms, setSymptoms] = useState<string[]>([])

  // Calculate cycle predictions
  const daysSinceLastPeriod = Math.floor((new Date().getTime() - lastPeriodStart.getTime()) / (1000 * 60 * 60 * 24))
  const daysUntilNextPeriod = averageCycleLength - daysSinceLastPeriod
  const currentPhase =
    daysSinceLastPeriod <= 5
      ? "Menstruatsiya"
      : daysSinceLastPeriod <= 14
        ? "Follikulyar faza"
        : daysSinceLastPeriod <= 16
          ? "Ovulyatsiya"
          : "Luteal faza"

  const symptomsList = [
    "Bosh og'rig'i",
    "Qorin og'rig'i",
    "Kayfiyat o'zgarishi",
    "Charchoq",
    "Ko'krak og'rig'i",
    "Orqa og'rig'i",
  ]

  const toggleSymptom = (symptom: string) => {
    setSymptoms((prev) => (prev.includes(symptom) ? prev.filter((s) => s !== symptom) : [...prev, symptom]))
  }

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-6xl space-y-6">
        <div>
          <h2 className="mb-2 text-3xl font-bold text-foreground">Menstrual Sikl Kuzatuvi</h2>
          <p className="text-muted-foreground">Sizning siklizni kuzatib boring va sog'ligingizni nazorat qiling</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Quick Stats */}
          <Card className="bg-gradient-to-br from-primary/10 to-secondary/10">
            <CardContent className="p-6">
              <div className="mb-2 flex items-center gap-2">
                <CalendarIcon className="h-5 w-5 text-primary" />
                <span className="text-sm font-medium text-muted-foreground">Keyingi sikl</span>
              </div>
              <div className="mb-1 text-3xl font-bold text-foreground">{daysUntilNextPeriod} kun</div>
              <p className="text-sm text-muted-foreground">Taxminiy boshlanish sanasi</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-secondary/10 to-accent/10">
            <CardContent className="p-6">
              <div className="mb-2 flex items-center gap-2">
                <Droplets className="h-5 w-5 text-secondary" />
                <span className="text-sm font-medium text-muted-foreground">Joriy faza</span>
              </div>
              <div className="mb-1 text-2xl font-bold text-foreground">{currentPhase}</div>
              <p className="text-sm text-muted-foreground">Sikl {daysSinceLastPeriod}-kuni</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-accent/10 to-primary/10">
            <CardContent className="p-6">
              <div className="mb-2 flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-accent" />
                <span className="text-sm font-medium text-muted-foreground">O'rtacha sikl</span>
              </div>
              <div className="mb-1 text-3xl font-bold text-foreground">{averageCycleLength} kun</div>
              <p className="text-sm text-muted-foreground">Oxirgi 3 oylik o'rtacha</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Calendar */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Sikl kalendari</CardTitle>
                <CardDescription>Menstruatsiya kunlarini belgilang</CardDescription>
              </CardHeader>
              <CardContent className="flex justify-center">
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  className="rounded-md border"
                />
              </CardContent>
            </Card>

            {/* Symptoms Tracker */}
            <Card>
              <CardHeader>
                <CardTitle>Simptomlarni qayd qiling</CardTitle>
                <CardDescription>Bugungi simptomlaringizni belgilang</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {symptomsList.map((symptom) => (
                    <div key={symptom} className="flex items-center space-x-3">
                      <Checkbox
                        id={symptom}
                        checked={symptoms.includes(symptom)}
                        onCheckedChange={() => toggleSymptom(symptom)}
                      />
                      <Label htmlFor={symptom} className="cursor-pointer font-normal">
                        {symptom}
                      </Label>
                    </div>
                  ))}
                </div>
                <Button className="mt-6 w-full">Simptomlarni saqlash</Button>
              </CardContent>
            </Card>
          </div>

          {/* Insights */}
          <div className="lg:col-span-1 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Maslahatlar</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="rounded-lg bg-primary/10 p-4">
                  <div className="mb-2 flex items-center gap-2">
                    <Heart className="h-4 w-4 text-primary" />
                    <span className="font-medium text-foreground">Sog'lom turmush tarzi</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Muntazam jismoniy mashqlar va muvozanatli ovqatlanish siklni tartibga solishga yordam beradi
                  </p>
                </div>

                <div className="rounded-lg bg-secondary/10 p-4">
                  <div className="mb-2 flex items-center gap-2">
                    <AlertCircle className="h-4 w-4 text-secondary" />
                    <span className="font-medium text-foreground">Ovulyatsiya davri</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Keyingi ovulyatsiya taxminan 3 kundan keyin kutilmoqda. Bu davrda homilador bo'lish ehtimoli yuqori
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Oxirgi yozuvlar</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Oxirgi sikl boshlanishi</span>
                  <Badge variant="secondary">{format(lastPeriodStart, "dd MMM")}</Badge>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Sikl davomiyligi</span>
                  <Badge variant="secondary">5 kun</Badge>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Simptomlar soni</span>
                  <Badge variant="secondary">3 ta</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
