"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { useLocale } from "@/contexts/locale-context"
import { useTheme } from "@/contexts/theme-context"
import { Globe, Moon, Bell, Lock, Shield } from "lucide-react"

export default function SettingsPage() {
  const { locale, setLocale } = useLocale()
  const { theme, toggleTheme } = useTheme()

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-3xl space-y-6">
        <div>
          <h2 className="mb-2 text-3xl font-bold text-foreground">Sozlamalar</h2>
          <p className="text-muted-foreground">Platformangiz sozlamalarini boshqarish</p>
        </div>

        {/* Appearance */}
        <Card>
          <CardHeader>
            <CardTitle>Tashqi ko'rinish</CardTitle>
            <CardDescription>Interfeys tilini va mavzusini sozlang</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Globe className="h-5 w-5 text-muted-foreground" />
                <div>
                  <Label>Til</Label>
                  <p className="text-sm text-muted-foreground">Interfeys tili</p>
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant={locale === "uz" ? "default" : "outline"} size="sm" onClick={() => setLocale("uz")}>
                  O'zbek
                </Button>
                <Button variant={locale === "ru" ? "default" : "outline"} size="sm" onClick={() => setLocale("ru")}>
                  Русский
                </Button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Moon className="h-5 w-5 text-muted-foreground" />
                <div>
                  <Label>Qorong'i rejim</Label>
                  <p className="text-sm text-muted-foreground">Qorong'i ranglar palitrasi</p>
                </div>
              </div>
              <Switch checked={theme === "dark"} onCheckedChange={toggleTheme} />
            </div>
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card>
          <CardHeader>
            <CardTitle>Bildirishnomalar</CardTitle>
            <CardDescription>Qaysi bildirishnomalarni olishni sozlang</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Bell className="h-5 w-5 text-muted-foreground" />
                <div>
                  <Label>Email bildirishnomalar</Label>
                  <p className="text-sm text-muted-foreground">Uchrashuv eslatmalari va yangiliklar</p>
                </div>
              </div>
              <Switch defaultChecked />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Bell className="h-5 w-5 text-muted-foreground" />
                <div>
                  <Label>SMS bildirishnomalar</Label>
                  <p className="text-sm text-muted-foreground">Muhim eslatmalar uchun SMS</p>
                </div>
              </div>
              <Switch defaultChecked />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Bell className="h-5 w-5 text-muted-foreground" />
                <div>
                  <Label>Marketing xabarlari</Label>
                  <p className="text-sm text-muted-foreground">Maxsus takliflar va chegirmalar</p>
                </div>
              </div>
              <Switch />
            </div>
          </CardContent>
        </Card>

        {/* Privacy & Security */}
        <Card>
          <CardHeader>
            <CardTitle>Maxfiylik va xavfsizlik</CardTitle>
            <CardDescription>Ma'lumotlaringizni himoya qiling</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Lock className="h-5 w-5 text-muted-foreground" />
                <div>
                  <Label>Parolni o'zgartirish</Label>
                  <p className="text-sm text-muted-foreground">Yangi parol o'rnatish</p>
                </div>
              </div>
              <Button variant="outline">O'zgartirish</Button>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Shield className="h-5 w-5 text-muted-foreground" />
                <div>
                  <Label>Ikki bosqichli autentifikatsiya</Label>
                  <p className="text-sm text-muted-foreground">Qo'shimcha xavfsizlik qatlami</p>
                </div>
              </div>
              <Button variant="outline">Yoqish</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
