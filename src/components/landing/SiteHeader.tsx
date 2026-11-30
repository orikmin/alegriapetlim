import { MapPin, MessageCircle } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { BRAND } from './content'

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-zinc-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <div>
          <p className="text-xl font-semibold tracking-tight text-zinc-900">{BRAND.name}</p>
          <p className="text-sm text-zinc-600">{BRAND.subtitle}</p>
        </div>

        <div className="hidden items-center gap-6 text-sm text-zinc-700 md:flex">
          <a
            href={BRAND.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 transition-colors hover:text-zinc-900"
          >
            {BRAND.instagramHandle}
          </a>
          <p className="inline-flex items-center gap-2">
            <MapPin className="h-4 w-4" />
            {BRAND.location}
          </p>
        </div>

        <a href={BRAND.whatsappUrl} target="_blank" rel="noreferrer" aria-label="Abrir WhatsApp da Alegria Pet">
          <Button size="sm" className="rounded-full" leftIcon={<MessageCircle className="h-4 w-4" />}>
            {BRAND.whatsappLabel}
          </Button>
        </a>
      </div>
    </header>
  )
}
