"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft, MessageCircle } from "lucide-react"
import { useI18n } from "@/lib/i18n"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

const images = [
  // From public/NOIRVAEL
  "/NOIRVAEL/NOIRVAEL5.png",
  "/NOIRVAEL/NOIRVAEL7.png",
  "/NOIRVAEL/NOIRVAEL8.png",
  "/NOIRVAEL/NOIRVAEL9.png",
  "/NOIRVAEL/NOIRVAEL10.png",
  "/NOIRVAEL/NOIRVAEL11.png",
  "/NOIRVAEL/NOIRVAEL12.png",
  "/NOIRVAEL/NOIRVAEL13.jpeg",
  "/NOIRVAEL/NOIRVAEL17.jpeg",
  "/NOIRVAEL/NOIRVAEL18.jpeg",
  "/NOIRVAEL/NOIRVAEL19.jpeg",
  "/NOIRVAEL/NOIRVAEL20.jpeg",
  "/NOIRVAEL/NOIRVAEL21.jpeg",
  "/NOIRVAEL/NOIRVAEL22.jpeg",
  "/NOIRVAEL/NOIRVAEL23.jpeg",
  "/NOIRVAEL/NOIRVAEL24.jpeg",
  "/NOIRVAEL/NOIRVAEL25.jpeg",
  // From public/recursos
  "/recursos/noirvael-col-01.jpg",
  "/recursos/noirvael-col-02.jpg",
  "/recursos/noirvael-col-03.jpg",
  "/recursos/noirvael-col-04.jpg",
  "/recursos/noirvael-col-05.jpeg",
  "/recursos/noirvael-col-06.jpeg",
  "/recursos/noirvael-col-07.jpeg",
  "/recursos/noirvael-col-08.jpeg",
  "/recursos/noirvael-col-09.jpeg",
  "/recursos/noirvael-col-10.jpeg",
  "/recursos/noirvael-col-11.jpeg",
  "/recursos/noirvael-col-12.jpeg",
  "/recursos/noirvael-col-13.jpeg",
  "/recursos/noirvael-col-14.jpeg",
  "/recursos/noirvael-col-15.jpeg",
  "/recursos/noirvael-col-16.jpeg",
  "/recursos/noirvael-col-17.jpeg",
  "/recursos/noirvael-col-18.jpeg",
  "/recursos/noirvael-col-19.jpeg",
  "/recursos/noirvael-col-20.jpeg",
  "/recursos/noirvael-col-21.jpeg",
]

export default function CollectionPage() {
  const { t } = useI18n()

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      {/* Hero */}
      <section className="pt-32 pb-16">
        <div className="container mx-auto px-4 text-center">
          <span className="text-primary font-semibold text-sm uppercase tracking-[0.3em]">NØIRVAEL</span>
          <h1 className="text-4xl md:text-6xl font-bold mt-4 mb-4 tracking-tight">{t("collection.title")}</h1>
          <p className="text-lg text-muted-foreground mb-2">{t("collection.subtitle")}</p>
          <p className="text-muted-foreground max-w-xl mx-auto mb-8">{t("collection.description")}</p>
          <a href="https://wa.me/34612345678" target="_blank" rel="noopener noreferrer">
            <Button size="lg" className="text-lg px-8 tracking-wider">
              <MessageCircle className="w-5 h-5 mr-2" />
              {t("collection.cta")}
            </Button>
          </a>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="pb-24">
        <div className="container mx-auto px-4">
          <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
            {images.map((src, i) => (
              <div key={i} className="break-inside-avoid group overflow-hidden rounded-xl">
                <img
                  src={src}
                  alt={`NØIRVAEL Collection ${i + 1}`}
                  className="w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="pb-24">
        <div className="container mx-auto px-4 text-center">
          <div className="bg-secondary rounded-2xl p-12">
            <h2 className="text-2xl md:text-3xl font-bold text-secondary-foreground mb-4">{t("contact.ready.title")}</h2>
            <p className="text-secondary-foreground/80 mb-8 max-w-lg mx-auto">{t("collection.description")}</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="https://wa.me/34612345678" target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="text-lg px-8 tracking-wider">
                  <MessageCircle className="w-5 h-5 mr-2" />
                  {t("collection.cta")}
                </Button>
              </a>
              <Link href="/">
                <Button size="lg" variant="outline" className="text-lg px-8 tracking-wider border-secondary-foreground/30 text-secondary-foreground hover:bg-secondary-foreground/10">
                  <ArrowLeft className="w-5 h-5 mr-2" />
                  {t("collection.back")}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
