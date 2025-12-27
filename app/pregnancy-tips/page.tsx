"use client"

import type React from "react"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Baby, Heart, Apple, Activity, BookOpen, AlertCircle } from "lucide-react"

export default function PregnancyTipsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h2 className="mb-2 text-3xl font-bold text-foreground">Homiladorlik Maslahatlari</h2>
          <p className="text-muted-foreground">Homiladorlik davridagi foydali maslahatlar va ma'lumotlar</p>
        </div>

        {/* Trimester Navigation */}
        <div className="flex gap-2">
          <Button variant="default">1-chi trimester</Button>
          <Button variant="outline" className="bg-transparent">
            2-chi trimester
          </Button>
          <Button variant="outline" className="bg-transparent">
            3-chi trimester
          </Button>
        </div>

        {/* Weekly Progress */}
        <Card className="bg-gradient-to-r from-primary/10 to-secondary/10">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-2xl font-bold text-primary-foreground">
                12
              </div>
              <div className="flex-1">
                <h3 className="mb-1 text-xl font-semibold text-foreground">12-hafta homiladorlik</h3>
                <p className="text-muted-foreground">Chaqaloq o'lchami: taxminan 5-6 sm</p>
              </div>
              <Button>Batafsil ma'lumot</Button>
            </div>
          </CardContent>
        </Card>

        {/* Tips Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <TipCard
            icon={<Apple className="h-6 w-6" />}
            title="Ovqatlanish"
            description="Muvozanatli va to'yimli ovqatlanish homiladorlik davridagi eng muhim omillardan biri"
            badge="Zarur"
            color="primary"
          />

          <TipCard
            icon={<Activity className="h-6 w-6" />}
            title="Jismoniy faollik"
            description="Yengil jismoniy mashqlar va yurish homiladorlik uchun foydali"
            badge="Tavsiya etiladi"
            color="secondary"
          />

          <TipCard
            icon={<Heart className="h-6 w-6" />}
            title="Ruhiy salomatlik"
            description="Stress va tashvishdan qochish, dam olishga vaqt ajratish muhim"
            badge="Muhim"
            color="accent"
          />

          <TipCard
            icon={<BookOpen className="h-6 w-6" />}
            title="Ta'lim"
            description="Homiladorlik va tug'ruq haqida bilim olish sizni tayyorlaydi"
            badge="Foydali"
            color="secondary"
          />

          <TipCard
            icon={<AlertCircle className="h-6 w-6" />}
            title="Tibbiy nazorat"
            description="Muntazam shifokor nazorati va tekshiruvlar zarur"
            badge="Majburiy"
            color="primary"
          />

          <TipCard
            icon={<Baby className="h-6 w-6" />}
            title="Chaqaloq rivojlanishi"
            description="Har hafta chaqaloqning rivojlanishini kuzatib boring"
            badge="Qiziqarli"
            color="accent"
          />
        </div>

        {/* Detailed Article */}
        <Card>
          <CardHeader>
            <CardTitle>1-chi trimester: Muhim ma'lumotlar</CardTitle>
            <CardDescription>1-12 hafta: Homiladorlikning boshlanishi</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              Birinchi trimester homiladorlikning eng muhim davridir. Bu davrda chaqaloqning barcha asosiy organlari
              shakllanadi. Shuning uchun bu davrda o'zingizga alohida e'tibor berish kerak.
            </p>

            <div>
              <h4 className="mb-2 font-semibold text-foreground">Umumiy simptomlar:</h4>
              <ul className="list-disc space-y-1 pl-6">
                <li>Ertalabki ko'ngil aynish</li>
                <li>Charchoq va uyquchanlik</li>
                <li>Tez-tez siydik chiqarish</li>
                <li>Kayfiyat o'zgarishi</li>
                <li>Ko'krak sezgirligi</li>
              </ul>
            </div>

            <div>
              <h4 className="mb-2 font-semibold text-foreground">Tavsiyalar:</h4>
              <ul className="list-disc space-y-1 pl-6">
                <li>Folik kislota qabul qilish (400-800 mkg kuniga)</li>
                <li>Muvozanatli ovqatlanish va ko'p suyuqlik ichish</li>
                <li>Yetarli miqdorda dam olish</li>
                <li>Alkogol va chekishdan qochish</li>
                <li>Og'ir jismoniy mehnatdan qochish</li>
              </ul>
            </div>

            <Button className="mt-4">Shifokor bilan maslahatlashish</Button>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}

function TipCard({
  icon,
  title,
  description,
  badge,
  color,
}: {
  icon: React.ReactNode
  title: string
  description: string
  badge: string
  color: string
}) {
  const bgColor = color === "primary" ? "bg-primary/10" : color === "secondary" ? "bg-secondary/10" : "bg-accent/10"
  const textColor = color === "primary" ? "text-primary" : color === "secondary" ? "text-secondary" : "text-accent"

  return (
    <Card className="transition-all hover:shadow-lg">
      <CardContent className="p-6">
        <div className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl ${bgColor} ${textColor}`}>
          {icon}
        </div>
        <div className="mb-2 flex items-center gap-2">
          <h3 className="font-semibold text-foreground">{title}</h3>
          <Badge variant="secondary" className="text-xs">
            {badge}
          </Badge>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
      </CardContent>
    </Card>
  )
}
