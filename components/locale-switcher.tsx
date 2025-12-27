"use client"

import { useLocale } from "@/contexts/locale-context"
import { Button } from "@/components/ui/button"
import { Languages } from "lucide-react"

export function LocaleSwitcher() {
  const { locale, setLocale } = useLocale()

  return (
    <Button variant="ghost" size="sm" onClick={() => setLocale(locale === "uz" ? "ru" : "uz")} className="gap-2">
      <Languages className="h-4 w-4" />
      <span className="font-medium">{locale === "uz" ? "UZ" : "RU"}</span>
    </Button>
  )
}
