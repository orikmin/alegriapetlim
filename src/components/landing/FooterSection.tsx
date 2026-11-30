import { Clock3, MapPin, ShieldCheck } from 'lucide-react'
import { BRAND } from './content'

export function FooterSection() {
  return (
    <footer className="bg-zinc-950 px-4 py-12 text-zinc-200 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-3">
        <div>
          <p className="text-2xl font-semibold text-white">{BRAND.name}</p>
          <p className="mt-1 text-zinc-400">Hotel & Clínica Veterinária</p>
          <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
            <ShieldCheck className="h-4 w-4" />
            Clínica Veterinária 24h
          </p>
        </div>

        <div className="space-y-3 text-sm text-zinc-300">
          <p className="inline-flex items-center gap-2">
            <MapPin className="h-4 w-4 text-zinc-500" />
            Endereço: Limeira - SP
          </p>
          <p className="inline-flex items-center gap-2">
            <Clock3 className="h-4 w-4 text-zinc-500" />
            Atendimento: todos os dias, com supervisão veterinária 24h
          </p>
        </div>

        <div className="space-y-3 text-sm">
          <a
            href={BRAND.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-zinc-200 transition-colors hover:text-white"
          >
            {BRAND.instagramHandle}
          </a>
          <a
            href={BRAND.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="block text-zinc-300 transition-colors hover:text-white"
          >
            WhatsApp: {BRAND.whatsappLabel}
          </a>
        </div>
      </div>
    </footer>
  )
}
