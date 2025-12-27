import { CreditCard, Smartphone, Building } from "lucide-react"

export const paymentMethods = [
  {
    id: "click",
    name: "Click",
    description: "Telefon orqali to'lash",
    icon: Smartphone,
    available: true,
  },
  {
    id: "payme",
    name: "Payme",
    description: "Bank kartasi orqali",
    icon: CreditCard,
    available: true,
  },
  {
    id: "uzcard",
    name: "Uzcard",
    description: "Milliy to'lov tizimi",
    icon: Building,
    available: true,
  },
  {
    id: "card",
    name: "Bank kartasi",
    description: "Visa, Mastercard",
    icon: CreditCard,
    available: true,
  },
]

export function formatAmount(amount: number): string {
  return amount.toLocaleString("uz-UZ") + " so'm"
}

export function calculateServiceFee(amount: number): number {
  return Math.round(amount * 0.05) // 5% service fee
}

export function calculateTotal(amount: number): number {
  return amount + calculateServiceFee(amount)
}
