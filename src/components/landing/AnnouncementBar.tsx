import { Button } from '@/components/ui/Button'
import { BRAND, announcementText } from './content'

export function AnnouncementBar() {
  return (
    <div className="w-full bg-amber-300 text-zinc-900 border-b border-amber-400/80">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 text-sm font-medium sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <p>{announcementText}</p>
        <a href={BRAND.whatsappUrl} target="_blank" rel="noreferrer" aria-label="Garantir vaga no WhatsApp">
          <Button variant="primary" size="sm" className="p-3 bg-zinc-900 text-white hover:bg-zinc-800">
            Garantir Vaga no WhatsApp
          </Button>
        </a>
      </div>
    </div>
  )
}
