import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { AnimatedContainer } from '@/components/ui/AnimatedContainer'
import { faqItems } from './content'

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number>(0)

  const handleToggle = (index: number) => {
    setOpenIndex(current => (current === index ? -1 : index))
  }

  return (
    <section className="bg-zinc-100/80 px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <AnimatedContainer className="mb-10 space-y-3" direction="none">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-700">FAQ</p>
          <h2 className="text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl">
            Perguntas frequentes para sua tranquilidade.
          </h2>
        </AnimatedContainer>

        <div className="space-y-3">
          {faqItems.map((item, index) => {
            const isOpen = index === openIndex
            return (
              <AnimatedContainer key={item.question} delay={index * 0.04} direction="none">
                <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white">
                  <button
                    type="button"
                    onClick={() => handleToggle(index)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="font-medium text-zinc-900">{item.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-zinc-500 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {isOpen && <p className="px-5 pb-5 text-zinc-600 leading-relaxed">{item.answer}</p>}
                </div>
              </AnimatedContainer>
            )
          })}
        </div>
      </div>
    </section>
  )
}
