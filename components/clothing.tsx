"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ShoppingCart } from "lucide-react"
import { useI18n } from "@/lib/i18n"
import Link from "next/link"

const products = [
  { name: "NOIRVAEL Camiseta Signature", category: "Camisetas", price: "49.99", image: "/NOIRVAEL/NOIRVAEL5.png" },
  { name: "NOIRVAEL Hoodie Forged in Silence", category: "Hoodies", price: "69.99", image: "/NOIRVAEL/NOIRVAEL7.png" },
  { name: "NOIRVAEL Jogger Cargo", category: "Joggers", price: "59.99", image: "/NOIRVAEL/NOIRVAEL8.png" },
  { name: "NOIRVAEL Gorra Signature", category: "Gorras", price: "34.99", image: "/NOIRVAEL/NOIRVAEL9.png" },
  { name: "NOIRVAEL Stringer Tank", category: "Tanks", price: "42.99", image: "/NOIRVAEL/NOIRVAEL10.png" },
  { name: "NOIRVAEL Camiseta Oversized", category: "Camisetas", price: "54.99", image: "/NOIRVAEL/NOIRVAEL11.png" },
  { name: "NOIRVAEL Shorts Training", category: "Shorts", price: "44.99", image: "/NOIRVAEL/NOIRVAEL17.jpeg" },
  { name: "NOIRVAEL Thank You Pack", category: "Paquetes", price: "89.99", image: "/NOIRVAEL/NOIRVAEL13.jpeg" },
]

export function Clothing() {
  const { t } = useI18n()
  return (
    <section id="ropa" className="py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-[0.3em]">{t("clothing.label")}</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 text-balance">{t("clothing.title")}</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">{t("clothing.description")}</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {products.map((product, index) => (
            <Card key={index} className="group hover:shadow-2xl transition-all duration-300 overflow-hidden border-0">
              <div className="relative overflow-hidden bg-muted aspect-3/4">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
              </div>
              <CardContent className="p-5">
                <div className="text-xs text-muted-foreground uppercase tracking-wider mb-1">{product.category}</div>
                <h3 className="text-lg font-semibold mb-3">{product.name}</h3>
                <div className="flex items-center justify-between">
                  <div className="text-xl font-bold text-primary">${product.price}</div>
                  <Button size="sm" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                    <ShoppingCart className="w-4 h-4 mr-1" />
                    {t("clothing.add")}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="text-center">
          <Link href="/collection">
            <Button size="lg" variant="outline" className="text-lg px-8 border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent tracking-wider">
              {t("clothing.viewAll")}
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
