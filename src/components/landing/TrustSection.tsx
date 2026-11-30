import { Stethoscope, Video, Trees, House } from 'lucide-react'
import { Card, CardDescription, CardTitle } from '@/components/ui/Card'
import { AnimatedContainer } from '@/components/ui/AnimatedContainer'
import { differentialItems } from './content'

const icons = [Stethoscope, Video, Trees, House]

export function TrustSection() {
  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <AnimatedContainer className="mb-10 space-y-3" direction="none">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-700">Diferenciais</p>
          <h2 className="text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl">
            Confiança real para quem não abre mão de cuidado.
          </h2>
        </AnimatedContainer>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {differentialItems.map((item, index) => {
            const Icon = icons[index]
            return (
              <AnimatedContainer key={item.title} delay={index * 0.06}>
                <Card hoverEffect className="h-full rounded-3xl border-zinc-200/80 bg-white/80 p-6">
                  <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
                    <Icon className="h-5 w-5" />
                  </div>
                  <CardTitle className="mb-2 text-xl">{item.title}</CardTitle>
                  <CardDescription className="text-base leading-relaxed text-zinc-600">
                    {item.description}
                  </CardDescription>
                </Card>
              </AnimatedContainer>
            )
          })}
        </div>
      </div>
    </section>
  )
}
