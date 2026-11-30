import { ArrowRight, ShieldCheck } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { AnimatedContainer } from '@/components/ui/AnimatedContainer'
import { BRAND, heroContent } from './content'

export function HeroSection() {
  return (
    <section className="relative overflow-hidden px-4 pb-20 pt-14 sm:px-6 lg:px-8 lg:pt-20">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_10%,rgba(253,230,138,0.55),transparent_35%),radial-gradient(circle_at_80%_85%,rgba(187,247,208,0.6),transparent_38%),linear-gradient(to_bottom,#fffdf7,#f8fafc)]" />

      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <AnimatedContainer className="space-y-6" delay={0.05}>
          <p className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-800">
            <ShieldCheck className="h-4 w-4" />
            {heroContent.badge}
          </p>

          <h1 className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight text-zinc-900 sm:text-5xl lg:text-6xl">
            Seu pet feliz, seguro e acompanhado por
            <span className="font-serif italic font-normal text-emerald-700"> veterinários 24 horas</span>
            {' '}por dia.
          </h1>

          <p className="max-w-2xl text-lg leading-relaxed text-zinc-700">{heroContent.subtitle}</p>

          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href={`${BRAND.whatsappUrl}?text=Quero%20garantir%20vaga%20de%20fim%20de%20ano%20para%20meu%20pet`}
              target="_blank"
              rel="noreferrer"
              aria-label="Garantir vaga de fim de ano no WhatsApp"
            >
              <Button size="lg" className="rounded-full" rightIcon={<ArrowRight className="h-4 w-4" />}>
                {heroContent.primaryCta}
              </Button>
            </a>
            <a
              href={`${BRAND.whatsappUrl}?text=Quero%20agendar%20o%20dia%20de%20adaptacao%20ate%2011/12`}
              target="_blank"
              rel="noreferrer"
              aria-label="Agendar dia de adaptação no WhatsApp"
            >
              <Button size="lg" variant="outline" className="rounded-full border-zinc-300">
                {heroContent.secondaryCta}
              </Button>
            </a>
          </div>
        </AnimatedContainer>

        <AnimatedContainer delay={0.2} className="relative">
          <div className="relative overflow-hidden rounded-[2rem] border border-white/60 bg-white p-3 shadow-elevated">
            <img
              src="/images/Image12.jpg"
              alt="Cachorro recebendo carinho em ambiente supervisionado"
              className="h-[420px] w-full rounded-[1.5rem] object-cover"
            />
            <div className="absolute inset-x-7 bottom-7 rounded-2xl bg-white/90 p-4 shadow-subtle backdrop-blur">
              <p className="text-sm font-semibold text-zinc-900">Supervisão clínica e rotina monitorada 24h</p>
              <p className="mt-1 text-sm text-zinc-600">Equipe veterinária presente para conforto, segurança e bem-estar.</p>
            </div>
          </div>
        </AnimatedContainer>
      </div>
    </section>
  )
}
