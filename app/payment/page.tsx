"use client"

import { useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Input } from "@/components/ui/input"
import { CreditCard, Smartphone, Building, ShieldCheck, ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function PaymentPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const amount = searchParams.get("amount") || "150000"
  const providerId = searchParams.get("provider")
  const serviceType = searchParams.get("service")

  const [paymentMethod, setPaymentMethod] = useState<"click" | "payme" | "uzcard" | "card">("click")
  const [isProcessing, setIsProcessing] = useState(false)

  const handlePayment = async () => {
    setIsProcessing(true)
    // Mock payment processing
    await new Promise((resolve) => setTimeout(resolve, 2000))

    alert("To'lov muvaffaqiyatli amalga oshirildi!")
    router.push("/service-history")
  }

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-4xl space-y-6">
        {/* Back Button */}
        <Button variant="ghost" asChild className="gap-2">
          <Link href={`/booking/${serviceType}/${providerId}`}>
            <ArrowLeft className="h-4 w-4" />
            Orqaga
          </Link>
        </Button>

        <div>
          <h2 className="mb-2 text-3xl font-bold text-foreground">To'lov</h2>
          <p className="text-muted-foreground">Xavfsiz to'lov tizimi orqali to'lash</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Payment Method Selection */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>To'lov usulini tanlang</CardTitle>
                <CardDescription>Sizga qulay to'lov usulini tanlang</CardDescription>
              </CardHeader>
              <CardContent>
                <RadioGroup value={paymentMethod} onValueChange={(value: any) => setPaymentMethod(value)}>
                  {/* Click */}
                  <div className="flex items-center space-x-2 rounded-lg border border-border p-4 hover:border-primary">
                    <RadioGroupItem value="click" id="click" />
                    <Label htmlFor="click" className="flex flex-1 cursor-pointer items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                        <Smartphone className="h-6 w-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <div className="font-medium text-foreground">Click</div>
                        <div className="text-sm text-muted-foreground">Telefon orqali to'lash</div>
                      </div>
                    </Label>
                  </div>

                  {/* Payme */}
                  <div className="flex items-center space-x-2 rounded-lg border border-border p-4 hover:border-primary">
                    <RadioGroupItem value="payme" id="payme" />
                    <Label htmlFor="payme" className="flex flex-1 cursor-pointer items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary/10">
                        <CreditCard className="h-6 w-6 text-secondary" />
                      </div>
                      <div className="flex-1">
                        <div className="font-medium text-foreground">Payme</div>
                        <div className="text-sm text-muted-foreground">Bank kartasi orqali</div>
                      </div>
                    </Label>
                  </div>

                  {/* Uzcard */}
                  <div className="flex items-center space-x-2 rounded-lg border border-border p-4 hover:border-primary">
                    <RadioGroupItem value="uzcard" id="uzcard" />
                    <Label htmlFor="uzcard" className="flex flex-1 cursor-pointer items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
                        <Building className="h-6 w-6 text-accent" />
                      </div>
                      <div className="flex-1">
                        <div className="font-medium text-foreground">Uzcard</div>
                        <div className="text-sm text-muted-foreground">Milliy to'lov tizimi</div>
                      </div>
                    </Label>
                  </div>

                  {/* Bank Card */}
                  <div className="flex items-center space-x-2 rounded-lg border border-border p-4 hover:border-primary">
                    <RadioGroupItem value="card" id="card" />
                    <Label htmlFor="card" className="flex flex-1 cursor-pointer items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                        <CreditCard className="h-6 w-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <div className="font-medium text-foreground">Bank kartasi</div>
                        <div className="text-sm text-muted-foreground">Visa, Mastercard</div>
                      </div>
                    </Label>
                  </div>
                </RadioGroup>
              </CardContent>
            </Card>

            {/* Payment Details */}
            {paymentMethod === "card" && (
              <Card>
                <CardHeader>
                  <CardTitle>Karta ma'lumotlari</CardTitle>
                  <CardDescription>Xavfsiz SSL shifrlash bilan himoyalangan</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="card-number">Karta raqami</Label>
                    <Input id="card-number" placeholder="1234 5678 9012 3456" />
                  </div>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="expiry">Amal qilish muddati</Label>
                      <Input id="expiry" placeholder="MM/YY" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="cvv">CVV</Label>
                      <Input id="cvv" type="password" placeholder="123" maxLength={3} />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="card-name">Karta egasining ismi</Label>
                    <Input id="card-name" placeholder="CARDHOLDER NAME" />
                  </div>
                </CardContent>
              </Card>
            )}

            {paymentMethod === "click" && (
              <Card>
                <CardHeader>
                  <CardTitle>Click orqali to'lash</CardTitle>
                  <CardDescription>Telefon raqamingizni kiriting</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="phone">Telefon raqami</Label>
                    <Input id="phone" placeholder="+998 90 123 45 67" />
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Sizga SMS kod yuboriladi. Kodni kiritib to'lovni tasdiqlang.
                  </p>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Payment Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-6">
              <CardHeader>
                <CardTitle>To'lov xulosasi</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Xizmat narxi</span>
                    <span className="font-medium text-foreground">{Number.parseInt(amount).toLocaleString()} so'm</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Platforma to'lovi</span>
                    <span className="font-medium text-foreground">
                      {(Number.parseInt(amount) * 0.05).toLocaleString()} so'm
                    </span>
                  </div>
                  <div className="border-t border-border pt-3">
                    <div className="flex justify-between text-lg font-semibold">
                      <span>Jami:</span>
                      <span>{(Number.parseInt(amount) * 1.05).toLocaleString()} so'm</span>
                    </div>
                  </div>
                </div>

                <Button className="w-full" size="lg" onClick={handlePayment} disabled={isProcessing}>
                  {isProcessing ? "To'lov amalga oshirilmoqda..." : "To'lashni tasdiqlash"}
                </Button>

                <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
                  <ShieldCheck className="h-4 w-4" />
                  <span>Xavfsiz to'lov SSL shifrlash bilan</span>
                </div>

                <div className="rounded-lg bg-muted/50 p-4 text-xs text-muted-foreground">
                  <p className="mb-2 font-medium text-foreground">To'lov shartlari:</p>
                  <ul className="list-disc space-y-1 pl-4">
                    <li>To'lov qaytarib berilmaydi</li>
                    <li>24 soat oldin bekor qilish mumkin</li>
                    <li>Xizmat to'lovi provayderga o'tkaziladi</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
