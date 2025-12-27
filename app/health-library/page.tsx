"use client"

import type React from "react"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Search, Heart, Brain, Baby, Activity, Users, Calendar } from "lucide-react"

export default function HealthLibraryPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h2 className="mb-2 text-3xl font-bold text-foreground">Foydali Ma'lumotlar</h2>
          <p className="text-muted-foreground">Ayollar salomatligi haqida ishonchli va foydali maqolalar</p>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Maqolalarni qidirish..." className="pl-10" />
        </div>

        {/* Categories */}
        <div className="flex flex-wrap gap-2">
          <Button variant="default" size="sm">
            Barchasi
          </Button>
          <Button variant="outline" size="sm" className="bg-transparent">
            Ginekologiya
          </Button>
          <Button variant="outline" size="sm" className="bg-transparent">
            Psixologiya
          </Button>
          <Button variant="outline" size="sm" className="bg-transparent">
            Homiladorlik
          </Button>
          <Button variant="outline" size="sm" className="bg-transparent">
            Fitness
          </Button>
          <Button variant="outline" size="sm" className="bg-transparent">
            Ovqatlanish
          </Button>
        </div>

        {/* Featured Article */}
        <Card className="overflow-hidden">
          <div className="grid lg:grid-cols-2">
            <div className="relative aspect-video lg:aspect-auto">
              <img
                src="/women-health-wellness-happy.jpg"
                alt="Featured article"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-6 lg:p-8">
              <Badge className="mb-3">Tanlangan maqola</Badge>
              <h3 className="mb-3 text-2xl font-bold text-foreground">
                Ayollar salomatligini saqlashning 10 ta asosiy qoidasi
              </h3>
              <p className="mb-4 text-muted-foreground leading-relaxed">
                Har bir ayol bilishi kerak bo'lgan sog'lom turmush tarzi, to'g'ri ovqatlanish va muntazam tibbiy
                tekshiruvlar haqida to'liq ma'lumot. Professional shifokorlar tomonidan tavsiya etilgan qoidalar.
              </p>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <span>Dr. Malika Karimova</span>
                <span>•</span>
                <span>10 daqiqa o'qish</span>
              </div>
              <Button className="mt-6">To'liq o'qish</Button>
            </div>
          </div>
        </Card>

        {/* Articles Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <ArticleCard
            icon={<Heart className="h-5 w-5" />}
            category="Ginekologiya"
            title="Menstrual siklning normal davomiyligi"
            excerpt="Sikl davomiyligi, simptomlar va qachon shifokorga murojaat qilish kerakligi haqida"
            readTime="5 daqiqa"
            author="Dr. Nodira Rahimova"
          />

          <ArticleCard
            icon={<Brain className="h-5 w-5" />}
            category="Psixologiya"
            title="Homiladorlik davridagi kayfiyat o'zgarishi"
            excerpt="Gormon o'zgarishlari va ularning ruhiyatga ta'siri, qanday yordam olish mumkin"
            readTime="7 daqiqa"
            author="Sevara Rahimova"
          />

          <ArticleCard
            icon={<Baby className="h-5 w-5" />}
            category="Homiladorlik"
            title="Birinchi trimestrda ovqatlanish"
            excerpt="Homiladorlikning dastlabki oylarida to'g'ri ovqatlanish va vitamin qabul qilish"
            readTime="6 daqiqa"
            author="Dr. Zilola Usmonova"
          />

          <ArticleCard
            icon={<Activity className="h-5 w-5" />}
            category="Fitness"
            title="Homiladorlar uchun yoga mashqlari"
            excerpt="Xavfsiz va foydali yoga pozitsiyalari, nafas olish texnikasi"
            readTime="8 daqiqa"
            author="Kamila Nurmatova"
          />

          <ArticleCard
            icon={<Users className="h-5 w-5" />}
            category="Oila"
            title="Yangi onalar uchun maslahatlar"
            excerpt="Tug'ruqdan keyingi tiklanish, chaqaloqqa qarash va o'z-o'zini parvarish qilish"
            readTime="10 daqiqa"
            author="Dr. Malika Karimova"
          />

          <ArticleCard
            icon={<Calendar className="h-5 w-5" />}
            category="Ginekologiya"
            title="Muntazam tekshiruvlar jadvali"
            excerpt="Ayollar qancha vaqtda bir marta profilaktik tekshiruvdan o'tishi kerak"
            readTime="4 daqiqa"
            author="Dr. Nodira Rahimova"
          />
        </div>

        {/* Load More */}
        <div className="flex justify-center">
          <Button variant="outline" className="bg-transparent">
            Ko'proq yuklash
          </Button>
        </div>
      </div>
    </DashboardLayout>
  )
}

function ArticleCard({
  icon,
  category,
  title,
  excerpt,
  readTime,
  author,
}: {
  icon: React.ReactNode
  category: string
  title: string
  excerpt: string
  readTime: string
  author: string
}) {
  return (
    <Card className="group transition-all hover:shadow-lg">
      <CardHeader>
        <div className="mb-3 flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">{icon}</div>
          <Badge variant="secondary" className="text-xs">
            {category}
          </Badge>
        </div>
        <CardTitle className="group-hover:text-primary">{title}</CardTitle>
        <CardDescription className="leading-relaxed">{excerpt}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <span>{author}</span>
          <span>{readTime}</span>
        </div>
        <Button variant="ghost" className="mt-4 w-full">
          O'qish
        </Button>
      </CardContent>
    </Card>
  )
}
