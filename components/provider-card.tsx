import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Star, Clock, Globe } from "lucide-react"
import type { Provider } from "@/lib/mock-data"

export function ProviderCard({ provider }: { provider: Provider }) {
  return (
    <Card className="group transition-all hover:shadow-lg">
      <CardContent className="p-6">
        <div className="mb-4 flex gap-4">
          <div className="h-20 w-20 overflow-hidden rounded-xl bg-primary/10">
            <img
              src={provider.avatar || "/placeholder.svg"}
              alt={provider.name}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex-1">
            <h3 className="mb-1 text-lg font-semibold text-foreground group-hover:text-primary">{provider.name}</h3>
            <p className="mb-2 text-sm text-muted-foreground">{provider.specialization}</p>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1">
                <Star className="h-4 w-4 fill-primary text-primary" />
                <span className="text-sm font-medium">{provider.rating}</span>
                <span className="text-sm text-muted-foreground">({provider.reviewCount})</span>
              </div>
              <Badge variant="secondary" className="text-xs">
                {provider.experience} yil tajriba
              </Badge>
            </div>
          </div>
        </div>

        <p className="mb-4 line-clamp-2 text-sm text-muted-foreground leading-relaxed">{provider.bio}</p>

        <div className="mb-4 space-y-2 text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Globe className="h-4 w-4" />
            <span>{provider.languages.join(", ")}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Clock className="h-4 w-4" />
            <span>{provider.availability.join(", ")}</span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <span className="text-2xl font-bold text-foreground">{provider.price.toLocaleString()}</span>
            <span className="ml-1 text-sm text-muted-foreground">so'm</span>
          </div>
          <Button asChild>
            <Link href={`/booking/${provider.role}/${provider.id}`}>Band qilish</Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
