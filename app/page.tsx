import type React from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { LocaleSwitcher } from "@/components/locale-switcher"
import { ThemeToggle } from "@/components/theme-toggle"
import { Heart, Brain, Activity, Baby, Users, BookOpen } from "lucide-react"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary">
              <Heart className="h-6 w-6 text-primary-foreground" />
            </div>
            <span className="text-xl font-semibold text-foreground">Ayollar Salomatligi</span>
          </Link>

          <div className="flex items-center gap-2">
            <LocaleSwitcher />
            <ThemeToggle />
            <Button variant="ghost" asChild>
              <Link href="/login">Kirish</Link>
            </Button>
            <Button asChild>
              <Link href="/register">Ro'yxatdan o'tish</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          <div className="space-y-6">
            <div className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
              Professional Wellness Platform
            </div>
            <h1 className="text-4xl font-bold leading-tight tracking-tight text-foreground md:text-5xl lg:text-6xl text-balance">
              Sizning sog'ligingiz - bizning ustuvor yo'nalishimiz
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
              Professional shifokorlar, psixologlar va wellness mutaxassislari bilan onlayn va offline
              maslahatlashuvlar. Xavfsiz, shaxsiy va sifatli xizmatlar.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="text-base" asChild>
                <Link href="/register">Xizmat tanlash</Link>
              </Button>
              <Button size="lg" variant="outline" className="text-base bg-transparent" asChild>
                <Link href="#services">Batafsil ma'lumot</Link>
              </Button>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square overflow-hidden rounded-3xl bg-gradient-to-br from-primary/20 via-secondary/20 to-accent/20">
              <img src="/peaceful-woman-wellness-meditation-soft-lighting.jpg" alt="Women's wellness" className="h-full w-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section id="services" className="container mx-auto px-4 py-16">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">Bizning Xizmatlarimiz</h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Ayollar salomatligini har tomonlama qo'llab-quvvatlash uchun professional xizmatlar
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <ServiceCard
            icon={<Heart className="h-8 w-8" />}
            title="Shifokorlar Maslahati"
            description="Ginekologiya, endokrinologiya va boshqa mutaxassislar bilan maslahatlashuvlar"
            href="/doctors"
          />
          <ServiceCard
            icon={<Brain className="h-8 w-8" />}
            title="Psixolog Qabuli"
            description="Shaxsiy va oilaviy muammolarni hal qilishda professional yordam"
            href="/psychologists"
          />
          <ServiceCard
            icon={<Activity className="h-8 w-8" />}
            title="Yoga va Fitness"
            description="Maxsus ayollar uchun mo'ljallangan jismoniy mashqlar va yoga darslari"
            href="/fitness"
          />
          <ServiceCard
            icon={<Baby className="h-8 w-8" />}
            title="Homiladorlik Maslahatlari"
            description="Homiladorlik davrida kerakli ma'lumotlar va qo'llab-quvvatlash"
            href="/pregnancy-tips"
          />
          <ServiceCard
            icon={<Users className="h-8 w-8" />}
            title="Oilaviy Maslahatlar"
            description="Oila munosabatlarini yaxshilash bo'yicha professional maslahatlar"
            href="/family-counseling"
          />
          <ServiceCard
            icon={<BookOpen className="h-8 w-8" />}
            title="Foydali Ma'lumotlar"
            description="Ayollar salomatligi haqida ishonchli va foydali maqolalar"
            href="/health-library"
          />
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-y border-border bg-muted/50 py-16">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 md:grid-cols-3">
            <StatCard number="1000+" label="Faol foydalanuvchilar" />
            <StatCard number="50+" label="Professional mutaxassislar" />
            <StatCard number="5000+" label="Muvaffaqiyatli konsultatsiyalar" />
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="container mx-auto px-4 py-16">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">Mijozlar Fikrlari</h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Platformamizdan foydalanuvchilarning fikrlari
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <TestimonialCard
            quote="Juda qulay va xavfsiz platforma. Professional shifokorlar bilan onlayn maslahatlashish imkoniyati hayotimni osonlashtirdi."
            author="Dilnoza A."
            role="Mijoz"
          />
          <TestimonialCard
            quote="Psixolog bilan suhbat juda foydali bo'ldi. Maxfiylik va professional yondashuv ajoyib."
            author="Sevara K."
            role="Mijoz"
          />
          <TestimonialCard
            quote="Homiladorlik davridagi maslahatlar juda qimmatli. Barcha savollarimga javob oldim."
            author="Malika T."
            role="Mijoz"
          />
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-16">
        <Card className="overflow-hidden bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 p-8 md:p-12">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">
              Bugun o'z sog'ligingizga g'amxo'rlik qiling
            </h2>
            <p className="mb-8 text-lg text-muted-foreground">
              Platformamizga qo'shiling va professional mutaxassislar bilan bog'laning
            </p>
            <Button size="lg" className="text-base" asChild>
              <Link href="/register">Bepul ro'yxatdan o'tish</Link>
            </Button>
          </div>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-muted/30 py-12">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 md:grid-cols-4">
            <div>
              <div className="mb-4 flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                  <Heart className="h-5 w-5 text-primary-foreground" />
                </div>
                <span className="font-semibold text-foreground">Ayollar Salomatligi</span>
              </div>
              <p className="text-sm text-muted-foreground">Professional ayollar salomatligi platformasi</p>
            </div>

            <div>
              <h3 className="mb-4 font-semibold text-foreground">Xizmatlar</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/doctors" className="hover:text-foreground">
                    Shifokorlar
                  </Link>
                </li>
                <li>
                  <Link href="/psychologists" className="hover:text-foreground">
                    Psixologlar
                  </Link>
                </li>
                <li>
                  <Link href="/fitness" className="hover:text-foreground">
                    Fitness
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="mb-4 font-semibold text-foreground">Kompaniya</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/about" className="hover:text-foreground">
                    Biz haqimizda
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-foreground">
                    Aloqa
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className="hover:text-foreground">
                    Maxfiylik
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="mb-4 font-semibold text-foreground">Qo'llab-quvvatlash</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/help" className="hover:text-foreground">
                    Yordam markazi
                  </Link>
                </li>
                <li>
                  <Link href="/faq" className="hover:text-foreground">
                    FAQ
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-8 border-t border-border pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2025 Ayollar Salomatligi. Barcha huquqlar himoyalangan.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

function ServiceCard({
  icon,
  title,
  description,
  href,
}: {
  icon: React.ReactNode
  title: string
  description: string
  href: string
}) {
  return (
    <Link href={href}>
      <Card className="group h-full p-6 transition-all hover:shadow-lg hover:border-primary/50">
        <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
          {icon}
        </div>
        <h3 className="mb-2 text-xl font-semibold text-foreground">{title}</h3>
        <p className="text-muted-foreground leading-relaxed">{description}</p>
      </Card>
    </Link>
  )
}

function StatCard({ number, label }: { number: string; label: string }) {
  return (
    <div className="text-center">
      <div className="mb-2 text-4xl font-bold text-primary md:text-5xl">{number}</div>
      <div className="text-muted-foreground">{label}</div>
    </div>
  )
}

function TestimonialCard({ quote, author, role }: { quote: string; author: string; role: string }) {
  return (
    <Card className="p-6">
      <p className="mb-4 text-muted-foreground leading-relaxed italic">"{quote}"</p>
      <div>
        <div className="font-semibold text-foreground">{author}</div>
        <div className="text-sm text-muted-foreground">{role}</div>
      </div>
    </Card>
  )
}
