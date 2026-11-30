import { Star } from 'lucide-react'
import { AnimatedContainer } from '@/components/ui/AnimatedContainer'
import Carousel from '@/components/Carousel'
import { testimonialItems } from './content'

export function TestimonialsSection() {
  const reviewSlides = testimonialItems.map(item => (
    <article key={item.tutor} className="h-full overflow-y-auto rounded-3xl border border-zinc-200 bg-white p-4 text-zinc-900">
      <div className="mb-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-full bg-zinc-900 text-xs font-semibold text-white">
            {item.avatar}
          </div>
          <div>
            <p className="text-sm font-semibold text-zinc-900">{item.tutor}</p>
            <p className="text-xs text-zinc-500">Google Maps</p>
          </div>
        </div>
        <div className="flex items-center gap-1 text-amber-500">
          {Array.from({ length: 5 }).map((_, starIndex) => (
            <Star key={starIndex} className="h-3.5 w-3.5 fill-current" />
          ))}
        </div>
      </div>

      <p className="text-sm leading-relaxed text-zinc-700">“{item.feedback}”</p>
    </article>
  ))

  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <AnimatedContainer className="mb-10 space-y-3" direction="none">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-700">Prova social</p>
          <h2 className="text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl">
            Avaliações reais de tutores no Google Maps.
          </h2>
          <p className="max-w-3xl text-zinc-600">
            Depoimentos públicos de clientes que confiaram seus pets à Alegria Pet.
          </p>
        </AnimatedContainer>

        <AnimatedContainer delay={0.05}>
          <div className="md:hidden">
            <Carousel
              items={reviewSlides}
              baseWidth="100%"
              aspectRatio={1.85}
              effect="tilt"
              indicator="dots"
              arrows={false}
              autoplay
              autoplayDelay={5200}
              pauseOnHover
              loop
              draggable
              frame={false}
              peek={14}
              gap={12}
              theme="light"
              className="mx-auto"
            />
          </div>

          <div className="hidden md:block">
            <Carousel
              items={reviewSlides}
              baseWidth="100%"
              aspectRatio={2.6}
              effect="tilt"
              indicator="dots"
              arrows={false}
              autoplay
              autoplayDelay={5200}
              pauseOnHover
              loop
              draggable
              frame={false}
              peek={24}
              gap={16}
              theme="light"
              className="mx-auto"
            />
          </div>
        </AnimatedContainer>
      </div>
    </section>
  )
}
