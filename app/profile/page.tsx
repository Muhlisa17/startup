"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useAuth } from "@/contexts/auth-context"
import { User, Mail, Phone, MapPin } from "lucide-react"

export default function ProfilePage() {
  const { user } = useAuth()

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-3xl space-y-6">
        <div>
          <h2 className="mb-2 text-3xl font-bold text-foreground">Mening Profilim</h2>
          <p className="text-muted-foreground">Shaxsiy ma'lumotlaringizni boshqarish</p>
        </div>

        {/* Profile Header */}
        <Card>
          <CardContent className="flex items-center gap-6 p-6">
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-primary text-4xl font-bold text-primary-foreground">
              {user?.name?.charAt(0).toUpperCase() || "U"}
            </div>
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-foreground">{user?.name || "User Name"}</h3>
              <p className="text-muted-foreground">{user?.email}</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Rol: {user?.role === "client" ? "Mijoz" : user?.role === "provider" ? "Mutaxassis" : "Admin"}
              </p>
            </div>
            <Button>Rasmni o'zgartirish</Button>
          </CardContent>
        </Card>

        {/* Personal Information */}
        <Card>
          <CardHeader>
            <CardTitle>Shaxsiy ma'lumotlar</CardTitle>
            <CardDescription>Sizning asosiy ma'lumotlaringiz</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="name">To'liq ism</Label>
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4 text-muted-foreground" />
                  <Input id="name" defaultValue={user?.name} />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <Input id="email" type="email" defaultValue={user?.email} />
                </div>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="phone">Telefon</Label>
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <Input id="phone" type="tel" placeholder="+998 90 123 45 67" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="location">Manzil</Label>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <Input id="location" placeholder="Toshkent, O'zbekiston" />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="bio">Bio</Label>
              <Textarea id="bio" placeholder="O'zingiz haqingizda qisqacha ma'lumot..." rows={4} />
            </div>

            <div className="flex justify-end gap-2">
              <Button variant="outline">Bekor qilish</Button>
              <Button>O'zgarishlarni saqlash</Button>
            </div>
          </CardContent>
        </Card>

        {/* Health Information (for clients) */}
        {user?.role === "client" && (
          <Card>
            <CardHeader>
              <CardTitle>Salomatlik ma'lumotlari</CardTitle>
              <CardDescription>Shaxsiy salomatlik haqida ma'lumotlar (ixtiyoriy)</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="height">Bo'yi (sm)</Label>
                  <Input id="height" type="number" placeholder="165" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="weight">Vazni (kg)</Label>
                  <Input id="weight" type="number" placeholder="60" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="medical-history">Tibbiy tarix</Label>
                <Textarea
                  id="medical-history"
                  placeholder="Surunkali kasalliklar, allergiya va boshqa muhim ma'lumotlar..."
                  rows={4}
                />
              </div>

              <div className="flex justify-end gap-2">
                <Button variant="outline">Bekor qilish</Button>
                <Button>O'zgarishlarni saqlash</Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  )
}
