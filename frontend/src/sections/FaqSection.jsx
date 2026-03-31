import { useState } from 'react'
import Reveal from '../components/Reveal'
import Container from '../components/Container'
import SectionIntro from '../components/SectionIntro'
import { faqs } from '../data/faqs'

const FaqSection = () => {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section className="py-20 sm:py-24">
      <Container>
        <Reveal>
          <SectionIntro
            eyebrow="FAQ"
            title="Questions patients often ask before booking."
            description="Clear answers close information gaps, build trust, and make the first consultation feel easier to book."
          />
        </Reveal>

        <div className="mt-12 space-y-4">
          {faqs.map((item, index) => {
            const isOpen = index === openIndex
            const panelId = `faq-panel-${index}`
            const buttonId = `faq-trigger-${index}`

            return (
              <Reveal key={item.question} delay={index * 0.05}>
                <div className="rounded-[2rem] border border-stone-200 bg-white shadow-[0_18px_50px_rgba(28,25,23,0.05)]">
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                    className="w-full p-6 text-left transition hover:text-stone-950"
                  >
                    <div className="flex items-start justify-between gap-6">
                      <h3 className="max-w-3xl text-xl font-semibold text-stone-950">
                        {item.question}
                      </h3>
                      <span className="rounded-full bg-stone-100 px-3 py-1 text-sm font-semibold text-stone-700">
                        {isOpen ? '-' : '+'}
                      </span>
                    </div>
                  </button>
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className={isOpen ? 'px-6 pb-6' : 'hidden'}
                  >
                    <p className="max-w-4xl text-base leading-8 text-stone-600">{item.answer}</p>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </Container>
    </section>
  )
}

export default FaqSection
