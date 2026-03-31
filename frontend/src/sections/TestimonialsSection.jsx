import * as FramerMotion from 'framer-motion'
import { useEffect, useState } from 'react'
import Container from '../components/Container'
import Reveal from '../components/Reveal'
import SectionIntro from '../components/SectionIntro'
import { testimonials } from '../data/testimonials'

const stars = Array.from({ length: 5 }, (_, index) => index)

const TestimonialsSection = () => {
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % testimonials.length)
    }, 5000)

    return () => window.clearInterval(timer)
  }, [])

  const activeTestimonial = testimonials[activeIndex]

  return (
    <section className="py-20 sm:py-24">
      <Container>
        <Reveal>
          <SectionIntro
            eyebrow="Testimonials"
            title="Patients remember how carefully they were guided, not just the final result."
            description="The strongest conversion asset for a clinic homepage is proof of trust. These testimonials are written in a realistic tone to feel close to what a prospective patient expects to hear."
          />
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <Reveal>
            <div className="overflow-hidden rounded-[2.5rem] border border-stone-200 bg-stone-950 p-8 text-white shadow-[0_28px_90px_rgba(28,25,23,0.16)] sm:p-10">
              <div className="flex items-center gap-2 text-amber-300">
                {stars.map((star) => (
                  <svg key={star} viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                    <path d="m12 3.8 2.56 5.18 5.72.83-4.14 4.04.98 5.7L12 16.86l-5.12 2.69.98-5.7L3.72 9.8l5.72-.83L12 3.8Z" />
                  </svg>
                ))}
              </div>

              <div className="relative mt-8 min-h-[18rem]">
                <FramerMotion.AnimatePresence mode="wait">
                  <FramerMotion.motion.div
                    key={activeTestimonial.name}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -18 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <p className="font-display text-4xl leading-tight text-white sm:text-5xl">
                      "{activeTestimonial.quote}"
                    </p>
                    <div className="mt-8 border-t border-white/10 pt-6">
                      <p className="text-lg font-semibold">{activeTestimonial.name}</p>
                      <p className="mt-2 text-sm uppercase tracking-[0.24em] text-stone-400">
                        {activeTestimonial.treatment}
                      </p>
                    </div>
                  </FramerMotion.motion.div>
                </FramerMotion.AnimatePresence>
              </div>
            </div>
          </Reveal>

          <div className="grid gap-4">
            {testimonials.map((testimonial, index) => {
              const isActive = index === activeIndex

              return (
                <Reveal key={testimonial.name} delay={index * 0.06}>
                  <button
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    className={`w-full rounded-[1.8rem] border p-6 text-left transition duration-300 ${
                      isActive
                        ? 'border-stone-950 bg-stone-950 text-white shadow-[0_24px_70px_rgba(28,25,23,0.14)]'
                        : 'border-stone-200 bg-white text-stone-900 hover:border-stone-300 hover:shadow-[0_18px_50px_rgba(28,25,23,0.06)]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-lg font-semibold">{testimonial.name}</p>
                        <p
                          className={`mt-2 text-xs uppercase tracking-[0.24em] ${
                            isActive ? 'text-stone-400' : 'text-stone-500'
                          }`}
                        >
                          {testimonial.treatment}
                        </p>
                      </div>
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] ${
                          isActive ? 'bg-white/10 text-white' : 'bg-stone-100 text-stone-600'
                        }`}
                      >
                        {isActive ? 'Viewing' : 'Select'}
                      </span>
                    </div>
                    <p
                      className={`mt-4 text-base leading-7 ${
                        isActive ? 'text-stone-300' : 'text-stone-600'
                      }`}
                    >
                      {testimonial.quote}
                    </p>
                  </button>
                </Reveal>
              )
            })}
          </div>
        </div>
      </Container>
    </section>
  )
}

export default TestimonialsSection
