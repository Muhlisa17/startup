"use client"

import { useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Calendar } from "@/components/ui/calendar"
import { doctors, psychologists, fitnessInstructors } from "@/lib/mock-data"
import { ArrowLeft, CalendarIcon, Clock, MapPin, Video, Star } from "lucide-react"
import Link from "next/link"

export default function BookingPage() {
  const params = useParams()
  const router = useRouter()
  const [bookingType, setBookingType] = useState<"online" | "offline">("online")
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date())
  const [selectedTime, setSelectedTime] = useState<string>("")

  // Find provider
  const allProviders = [...doctors, ...psychologists, ...fitnessInstructors]
  const provider = allProviders.find((p) => p.id === params.providerId)

  if (!provider) {
    return (
      <DashboardLayout>
        <div className="flex h-full items-center justify-center">
          <p>Provider not found</p>
        </div>
      </DashboardLayout>
    )
  }

  const timeSlots = ["09:00", "10:00", "11:00", "12:00", "14:00", "15:00", "16:00", "17:00", "18:00"]

  const handleBooking = () => {
    // Mock booking logic
    if (!selectedTime) {
      alert("Iltimos, vaqtni tanlang")
      return
    }
    // Navigate to payment page with booking details
    router.push(
      `/payment?amount=${provider.price}&provider=${provider.id}&service=${params.serviceType}&date=${selectedDate?.toISOString()}&time=${selectedTime}`,
    )
  }

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-5xl space-y-6">
        {/* Back Button */}
        <Button variant="ghost" asChild className="gap-2">
          <Link href={`/${params.serviceType}`}>
            <ArrowLeft className="h-4 w-4" />
            Orqaga
          </Link>
        </Button>

        {/* Provider Info */}
        <Card>
          <CardContent className="flex gap-6 p-6">
            <div className="h-32 w-32 overflow-hidden rounded-xl bg-primary/10">
              <img
                src={provider.avatar || "/placeholder.svg"}
                alt={provider.name}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex-1">
              <h2 className="mb-2 text-2xl font-bold text-foreground">{provider.name}</h2>
              <p className="mb-3 text-muted-foreground">{provider.specialization}</p>
              <div className="mb-3 flex items-center gap-4 text-sm">
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-primary text-primary" />
                  <span className="font-medium">{provider.rating}</span>
                  <span className="text-muted-foreground">({provider.reviewCount} ta baholash)</span>
                </div>
                <span className="text-muted-foreground">{provider.experience} yil tajriba</span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">{provider.bio}</p>
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Booking Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Booking Type */}
            <Card>
              <CardHeader>
                <CardTitle>Konsultatsiya turi</CardTitle>
                <CardDescription>Onlayn yoki offline formatni tanlang</CardDescription>
              </CardHeader>
              <CardContent>
                <RadioGroup value={bookingType} onValueChange={(value: any) => setBookingType(value)}>
                  <div className="flex items-center space-x-2 rounded-lg border border-border p-4 hover:border-primary">
                    <RadioGroupItem value="online" id="online" />
                    <Label htmlFor="online" className="flex flex-1 cursor-pointer items-center gap-3">
                      <Video className="h-5 w-5 text-primary" />
                      <div>
                        <div className="font-medium">Onlayn konsultatsiya</div>
                        <div className="text-sm text-muted-foreground">Video qo'ng'iroq orqali</div>
                      </div>
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2 rounded-lg border border-border p-4 hover:border-primary">
                    <RadioGroupItem value="offline" id="offline" />
                    <Label htmlFor="offline" className="flex flex-1 cursor-pointer items-center gap-3">
                      <MapPin className="h-5 w-5 text-primary" />
                      <div>
                        <div className="font-medium">Offline konsultatsiya</div>
                        <div className="text-sm text-muted-foreground">Klinikada shaxsiy uchrashuv</div>
                      </div>
                    </Label>
                  </div>
                </RadioGroup>
              </CardContent>
            </Card>

            {/* Date Selection */}
            <Card>
              <CardHeader>
                <CardTitle>Sana va vaqtni tanlang</CardTitle>
                <CardDescription>Sizga qulay sana va vaqtni belgilang</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-center">
                  <Calendar
                    mode="single"
                    selected={selectedDate}
                    onSelect={setSelectedDate}
                    disabled={(date) => date < new Date()}
                    className="rounded-md border"
                  />
                </div>

                {/* Time Slots */}
                <div>
                  <Label className="mb-3 block">Vaqt oralig'ini tanlang</Label>
                  <div className="grid grid-cols-4 gap-2">
                    {timeSlots.map((time) => (
                      <Button
                        key={time}
                        variant={selectedTime === time ? "default" : "outline"}
                        size="sm"
                        onClick={() => setSelectedTime(time)}
                      >
                        {time}
                      </Button>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Booking Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-6">
              <CardHeader>
                <CardTitle>Buyurtma xulosasi</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3 text-sm">
                  <div className="flex items-start gap-3">
                    <CalendarIcon className="mt-0.5 h-4 w-4 text-muted-foreground" />
                    <div>
                      <div className="font-medium">Sana</div>
                      <div className="text-muted-foreground">
                        {selectedDate ? selectedDate.toLocaleDateString("uz-UZ") : "Tanlanmagan"}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-4 w-4 text-muted-foreground" />
                    <div>
                      <div className="font-medium">Vaqt</div>
                      <div className="text-muted-foreground">{selectedTime || "Tanlanmagan"}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    {bookingType === "online" ? (
                      <Video className="mt-0.5 h-4 w-4 text-muted-foreground" />
                    ) : (
                      <MapPin className="mt-0.5 h-4 w-4 text-muted-foreground" />
                    )}
                    <div>
                      <div className="font-medium">Format</div>
                      <div className="text-muted-foreground">{bookingType === "online" ? "Onlayn" : "Offline"}</div>
                    </div>
                  </div>
                </div>

                <div className="border-t border-border pt-4">
                  <div className="mb-4 flex justify-between text-lg font-semibold">
                    <span>Jami:</span>
                    <span>{provider.price.toLocaleString()} so'm</span>
                  </div>

                  <Button className="w-full" size="lg" onClick={handleBooking}>
                    Tasdiqlash va to'lash
                  </Button>
                </div>

                <p className="text-xs text-muted-foreground">
                  Buyurtmani tasdiqlash orqali siz xizmat shartlari va maxfiylik siyosatiga rozilik bildirasiz
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
