import { ArrowUpRight } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { AnimatedContainer } from '@/components/ui/AnimatedContainer'
import Carousel from '@/components/Carousel'
import { BRAND, galleryItems } from './content'

export function GallerySection() {
  return (
    <section className="bg-zinc-950 px-4 py-20 text-zinc-100 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <AnimatedContainer className="mb-10 flex flex-wrap items-end justify-between gap-5" direction="none">
          <div className="space-y-3">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-300">Galeria</p>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Estrutura pensada para brincar, descansar e se sentir em casa.
            </h2>
          </div>
          <a href={BRAND.instagramUrl} target="_blank" rel="noreferrer" aria-label="Ver mais momentos no Instagram">
            <Button
              variant="outline"
              className="rounded-full border-zinc-700 text-zinc-100 hover:bg-zinc-800"
              rightIcon={<ArrowUpRight className="h-4 w-4" />}
            >
              Ver mais momentos no Instagram
            </Button>
          </a>
        </AnimatedContainer>

        <AnimatedContainer delay={0.05}>
          <div className="lg:hidden">
            <Carousel
              items={galleryItems.map(item => ({
                image: item.src,
                alt: item.alt,
                title: item.label,
              }))}
              baseWidth="100%"
              aspectRatio={1}
              effect="slide"
              indicator="dots"
              arrows
              autoplay
              autoplayDelay={3500}
              pauseOnHover
              loop
              draggable
              frame={false}
              peek={22}
              gap={12}
              theme="dark"
              className="mx-auto"
            />
          </div>

          <div className="hidden lg:relative lg:left-1/2 lg:block lg:w-screen lg:-translate-x-1/2 lg:px-8 xl:px-12">
            <Carousel
              items={galleryItems.map(item => ({
                image: item.src,
                alt: item.alt,
                title: item.label,
              }))}
              baseWidth="100%"
              aspectRatio={1}
              effect="slide"
              indicator="dots"
              arrows
              autoplay
              autoplayDelay={3200}
              pauseOnHover
              loop
              draggable
              frame={false}
              peek={220}
              gap={20}
              theme="dark"
              className="mx-auto"
            />
          </div>
        </AnimatedContainer>
      </div>
    </section>
  )
}
