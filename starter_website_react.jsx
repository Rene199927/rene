import React, { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, CheckCircle2, Mail, Menu, Star } from "lucide-react";

// 🎨 Bunter, bildstarker Website-Starter
// - Mehr Farben (Gradienten, Akzentfarben)
// - Große Hero-Grafik, Bild-Galerie, Testimonials
// - Weiterhin React + Tailwind + shadcn/ui + framer-motion

export default function StarterWebsite() {
  const [open, setOpen] = useState(false);

  const features = [
    {
      title: "Rasant & Responsiv",
      desc: "Optimiert für Mobil, Tablet und Desktop. Sofort einsatzbereit.",
    },
    {
      title: "Farbstarkes Design",
      desc: "Hochwertige Gradienten, Kontraste und Bildkompositionen.",
    },
    {
      title: "Erweiterbar",
      desc: "Baue Sektionen, Komponenten und Seiten modular aus.",
    },
  ];

  const gallery = [
    "https://images.unsplash.com/photo-1496302662116-85c8de4e17b0?q=80&w=1600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?q=80&w=1600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1492724441997-5dc865305da7?q=80&w=1600&auto=format&fit=crop",
  ];

  const testimonials = [
    {
      name: "Alex M.",
      role: "Gründer:in",
      text:
        "Die Vorlage war in wenigen Stunden live. Farben & Bilder wirken super professionell.",
      avatar:
        "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=400&auto=format&fit=crop",
    },
    {
      name: "Samira K.",
      role: "Marketing",
      text:
        "Beste Basis für Landingpages. Animationen und Komponenten sparen richtig Zeit.",
      avatar:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&auto=format&fit=crop",
    },
  ];

  const plans = [
    {
      name: "Starter",
      price: "0€",
      perks: ["Bunte Landingpage", "Kontaktsektion", "SEO-Basics"],
    },
    {
      name: "Pro",
      price: "29€",
      perks: ["Mehrere Sektionen", "Komponenten (shadcn/ui)", "Animationen"],
    },
    {
      name: "Business",
      price: "99€",
      perks: ["Blog/News", "Formulare", "Priorisierter Support"],
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-fuchsia-50 via-sky-50 to-white text-gray-900">
      {/* Navbar */}
      <header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-white/70 border-b">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <a href="#hero" className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-2xl bg-gradient-to-br from-fuchsia-500 to-sky-500" />
            <span className="font-semibold">Deine Marke</span>
          </a>
          <div className="hidden gap-6 md:flex">
            <a href="#features" className="hover:opacity-80">Features</a>
            <a href="#gallery" className="hover:opacity-80">Galerie</a>
            <a href="#about" className="hover:opacity-80">Über uns</a>
            <a href="#pricing" className="hover:opacity-80">Preise</a>
            <a href="#contact" className="hover:opacity-80">Kontakt</a>
          </div>
          <div className="md:hidden">
            <Button variant="ghost" onClick={() => setOpen(!open)} aria-label="Menü umschalten">
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </nav>
        {open && (
          <div className="md:hidden border-t">
            <div className="mx-auto max-w-6xl px-4 py-2 flex flex-col gap-2">
              <a onClick={() => setOpen(false)} href="#features" className="py-1">Features</a>
              <a onClick={() => setOpen(false)} href="#gallery" className="py-1">Galerie</a>
              <a onClick={() => setOpen(false)} href="#about" className="py-1">Über uns</a>
              <a onClick={() => setOpen(false)} href="#pricing" className="py-1">Preise</a>
              <a onClick={() => setOpen(false)} href="#contact" className="py-1">Kontakt</a>
            </div>
          </div>
        )}
      </header>

      {/* Hero */}
      <section id="hero" className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 opacity-60 [background:radial-gradient(1200px_600px_at_70%_0%,#a21caf_0,transparent_50%)]" />
        <div className="mx-auto max-w-6xl px-4 py-20 md:py-28">
          <Badge className="mb-4 bg-gradient-to-r from-fuchsia-600 to-sky-600">Neu</Badge>
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl font-extrabold tracking-tight md:text-6xl"
          >
            Bunte Website in Minuten – mit echten Bildern
          </motion.h1>
          <p className="mt-4 max-w-2xl text-lg text-gray-700">
            Farblich auffällige Vorlage mit großem Hero-Bild, Galerie und Testimonials. Du kannst Texte & Medien sofort anpassen.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" className="bg-gradient-to-r from-fuchsia-600 to-sky-600 hover:from-fuchsia-700 hover:to-sky-700">
              <a href="#features" className="flex items-center gap-2">
                Loslegen
                <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
            <div className="flex items-center gap-2">
              <Input placeholder="Deine E-Mail" type="email" className="h-11" />
              <Button size="lg" variant="secondary" className="h-11">
                <Mail className="mr-2 h-4 w-4" />
                Demo anfordern
              </Button>
            </div>
          </div>
          <div className="mt-12 overflow-hidden rounded-2xl border shadow-sm">
            <img
              alt="Hero Visual"
              className="aspect-video w-full object-cover"
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2000&auto=format&fit=crop"
            />
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="mx-auto max-w-6xl px-4 py-16 md:py-24">
        <div className="mb-10">
          <h2 className="text-3xl font-semibold md:text-4xl">Warum dieser Starter?</h2>
          <p className="mt-3 max-w-2xl text-gray-600">
            Knackige Texte, kräftige Farben und starke Bilder – eine Vorlage, die hängen bleibt.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {features.map((f) => (
            <Card key={f.title} className="rounded-2xl bg-white/90">
              <CardHeader>
                <CardTitle>{f.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">{f.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="bg-gradient-to-br from-sky-50 to-fuchsia-50">
        <div className="mx-auto max-w-6xl px-4 py-16 md:py-24">
          <div className="mb-10">
            <h2 className="text-3xl font-semibold md:text-4xl">Bild-Galerie</h2>
            <p className="mt-3 max-w-2xl text-gray-600">
              Austauschbare Stock-Fotos (Unsplash). Ersetze die URLs durch deine eigenen Bilder.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
            {gallery.map((src, i) => (
              <div key={i} className="overflow-hidden rounded-xl border shadow-sm">
                <img src={src} alt={`Gallery ${i + 1}`} className="aspect-[4/3] w-full object-cover transition-transform duration-300 hover:scale-[1.03]" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="">
        <div className="mx-auto max-w-6xl px-4 py-16 md:py-24">
          <div className="grid items-center gap-10 md:grid-cols-2">
            <div>
              <h2 className="text-3xl font-semibold md:text-4xl">Über das Projekt</h2>
              <p className="mt-4 text-gray-700">
                Minimaler Code – maximale Wirkung. Du kannst Farben, Bilder und Layout unmittelbar austauschen. Die Struktur bleibt sauber und barrierearm.
              </p>
              <ul className="mt-6 space-y-2">
                {[
                  "Semantisches HTML und klare Hierarchie",
                  "Kontraste & Gradienten mit Tailwind",
                  "Leichte Erweiterbarkeit für neue Sektionen",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-1 h-5 w-5 text-fuchsia-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border p-6 shadow-sm bg-white/80">
              <div className="aspect-video w-full overflow-hidden rounded-xl">
                <img
                  className="h-full w-full object-cover"
                  src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=2000&auto=format&fit=crop"
                  alt="Team"
                />
              </div>
              <p className="mt-4 text-sm text-gray-500">Ein Bild sagt mehr als tausend Worte – nutze hier dein eigenes Teamfoto oder Produktbild.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 md:py-24">
          <h2 className="text-3xl font-semibold md:text-4xl">Das sagen Nutzer:innen</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {testimonials.map((t) => (
              <Card key={t.name} className="rounded-2xl">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <img src={t.avatar} alt={t.name} className="h-12 w-12 rounded-full object-cover" />
                    <div>
                      <p className="text-gray-700">{t.text}</p>
                      <div className="mt-3 flex items-center gap-2 text-sm text-gray-600">
                        <span className="font-medium">{t.name}</span>
                        <span>•</span>
                        <span>{t.role}</span>
                        <span className="ml-2 flex items-center gap-1">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="h-4 w-4 fill-current" />
                          ))}
                        </span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="mx-auto max-w-6xl px-4 py-16 md:py-24">
        <div className="mb-10">
          <h2 className="text-3xl font-semibold md:text-4xl">Preise</h2>
          <p className="mt-3 max-w-2xl text-gray-600">
            Wähle den Plan, der zu deinem Projekt passt. Du kannst jederzeit upgraden.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {plans.map((plan) => (
            <Card key={plan.name} className="flex flex-col rounded-2xl">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>{plan.name}</span>
                  <span className="text-2xl font-bold">{plan.price}</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-1 flex-col justify-between">
                <ul className="mb-6 space-y-2">
                  {plan.perks.map((p) => (
                    <li key={p} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-1 h-5 w-5 text-sky-600" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
                <Button className="w-full bg-gradient-to-r from-sky-600 to-fuchsia-600 hover:from-sky-700 hover:to-fuchsia-700">Auswählen</Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="bg-gradient-to-br from-fuchsia-50 to-sky-50">
        <div className="mx-auto max-w-6xl px-4 py-16 md:py-24">
          <div className="mb-8">
            <h2 className="text-3xl font-semibold md:text-4xl">Kontakt</h2>
            <p className="mt-3 max-w-2xl text-gray-600">
              Schreib uns eine Nachricht – wir melden uns in Kürze.
            </p>
          </div>
          <form className="grid gap-4 md:grid-cols-2">
            <Input placeholder="Vor- und Nachname" />
            <Input type="email" placeholder="E-Mail-Adresse" />
            <Input className="md:col-span-2" placeholder="Betreff" />
            <textarea className="md:col-span-2 min-h-[140px] rounded-md border px-3 py-2 outline-none focus:ring-2 focus:ring-fuchsia-600" placeholder="Deine Nachricht" />
            <div className="md:col-span-2">
              <Button size="lg" className="bg-gradient-to-r from-fuchsia-600 to-sky-600 hover:from-fuchsia-700 hover:to-sky-700">Nachricht senden</Button>
            </div>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-white/80">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-10 md:flex-row">
          <p className="text-sm text-gray-600">© {new Date().getFullYear()} Deine Marke. Alle Rechte vorbehalten.</p>
          <div className="flex items-center gap-4 text-sm text-gray-600">
            <a href="#">Datenschutz</a>
            <span>•</span>
            <a href="#">Impressum</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
