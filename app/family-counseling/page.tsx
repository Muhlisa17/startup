"use client"

import type React from "react"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Users, Heart, MessageCircle, Calendar, Shield } from "lucide-react"

export default function FamilyCounselingPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h2 className="mb-2 text-3xl font-bold text-foreground">Oilaviy Maslahatlar</h2>
          <p className="text-muted-foreground">Oila munosabatlarini yaxshilash bo'yicha professional yordam</p>
        </div>

        {/* Hero Card */}
        <Card className="overflow-hidden">
          <div className="grid lg:grid-cols-2">
            <div className="bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 p-8">
              <div className="flex h-full flex-col justify-center">
                <h3 className="mb-4 text-2xl font-bold text-foreground">Professional oilaviy terapiya</h3>
                <p className="mb-6 text-muted-foreground leading-relaxed">
                  Oila munosabatlarini mustahkamlash, nizolarni hal qilish va o'zaro tushunishni yaxshilash uchun
                  tajribali psixologlar bilan ishlang
                </p>
                <Button size="lg" className="w-fit">
                  Maslahatlashuvga yozilish
                </Button>
              </div>
            </div>
            <div className="relative aspect-video lg:aspect-auto">
              <img
                src="/family-counseling-warm-supportive.jpg"
                alt="Family counseling"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </Card>

        {/* Services */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <ServiceCard
            icon={<Users className="h-6 w-6" />}
            title="Oilaviy terapiya"
            description="Butun oila a'zolari bilan birga ishlaydigan terapiya sessiyalari"
            sessions="8-12 sessiya"
          />

          <ServiceCard
            icon={<Heart className="h-6 w-6" />}
            title="Er-xotin maslahati"
            description="Nikoh munosabatlarini yaxshilash va mustahkamlash"
            sessions="6-10 sessiya"
          />

          <ServiceCard
            icon={<MessageCircle className="h-6 w-6" />}
            title="Kommunikatsiya ko'nikmalari"
            description="Oila ichidagi muloqotni yaxshilash bo'yicha amaliy mashg'ulotlar"
            sessions="4-6 sessiya"
          />

          <ServiceCard
            icon={<Shield className="h-6 w-6" />}
            title="Stress boshqaruvi"
            description="Oilaviy stress va mojarolarni hal qilish usullari"
            sessions="5-8 sessiya"
          />

          <ServiceCard
            icon={<Calendar className="h-6 w-6" />}
            title="Rejalashtirilgan sessiyalar"
            description="Sizning jadvalingizga mos keladigan muntazam uchrashuvlar"
            sessions="Moslashuvchan"
          />

          <ServiceCard
            icon={<Users className="h-6 w-6" />}
            title="Guruh terapiyasi"
            description="Boshqa oilalar bilan tajriba almashish"
            sessions="6-8 sessiya"
          />
        </div>

        {/* FAQ */}
        <Card>
          <CardHeader>
            <CardTitle>Tez-tez so'raladigan savollar</CardTitle>
            <CardDescription>Oilaviy maslahatlar haqida ko'proq ma'lumot</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h4 className="mb-2 font-semibold text-foreground">Oilaviy terapiya qanday yordam beradi?</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Oilaviy terapiya oila a'zolari o'rtasidagi munosabatlarni yaxshilash, kommunikatsiya ko'nikmalarini
                oshirish va nizolarni hal qilishda yordam beradi. Professional psixolog oilangizga xos muammolarni
                aniqlash va hal qilish yo'llarini topishga yordam beradi.
              </p>
            </div>

            <div>
              <h4 className="mb-2 font-semibold text-foreground">Qancha vaqt davom etadi?</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Terapiya davomiyligi oila muammolarining murakkabligiga bog'liq. O'rtacha 8-12 sessiya tavsiya etiladi,
                ammo ba'zi hollarda kamroq yoki ko'proq sessiyalar kerak bo'lishi mumkin.
              </p>
            </div>

            <div>
              <h4 className="mb-2 font-semibold text-foreground">Maxfiylik ta'minlanadimiбольше?</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Ha, barcha sessiyalar to'liq maxfiy. Psixologlar professional etika qoidalariga rioya qiladi va sizning
                shaxsiy ma'lumotlaringiz himoyalangan.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}

function ServiceCard({
  icon,
  title,
  description,
  sessions,
}: {
  icon: React.ReactNode
  title: string
  description: string
  sessions: string
}) {
  return (
    <Card className="transition-all hover:shadow-lg">
      <CardContent className="p-6">
        <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
          {icon}
        </div>
        <h3 className="mb-2 font-semibold text-foreground">{title}</h3>
        <p className="mb-4 text-sm text-muted-foreground leading-relaxed">{description}</p>
        <div className="text-xs text-muted-foreground">{sessions}</div>
      </CardContent>
    </Card>
  )
}
