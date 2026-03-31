import { useState } from 'react'
import * as FramerMotion from 'framer-motion'
import { Link } from 'react-router-dom'
import Container from '../components/Container'
import Reveal from '../components/Reveal'
import SectionIntro from '../components/SectionIntro'
import { images } from '../data/images'
import { services } from '../data/services'

const MotionDiv = FramerMotion.motion.div

const iconClassName = 'h-6 w-6 text-stone-950'

const icons = {
  botox: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={iconClassName}>
      <path d="M12 3v18M5 8h14M7.5 13h9" />
      <circle cx="12" cy="12" r="9" />
    </svg>
  ),
  weightLoss: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={iconClassName}>
      <path d="M12 4c3.8 0 7 3 7 6.7 0 4.8-4.6 8.8-7 9.3-2.4-.5-7-4.5-7-9.3C5 7 8.2 4 12 4Z" />
      <path d="M12 8.2c-1.1 1.3-1.7 2.7-1.7 4.2 0 1.5.6 2.9 1.7 4.1 1.1-1.2 1.7-2.6 1.7-4.1 0-1.5-.6-2.9-1.7-4.2Z" />
    </svg>
  ),
  skinTreatment: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={iconClassName}>
      <path d="M12 3 7 10h10l-5 11" />
      <path d="M4 14c1.5 1 3 1.5 4.5 1.5S11.5 15 13 14s3-1.5 4.5-1.5S20.5 13 22 14" />
    </svg>
  ),
  hairRestoration: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={iconClassName}>
      <path d="M12 3c4.4 0 8 3.6 8 8v2.8c0 3.6-2.4 6.9-5.8 8.2L12 19l-2.2 3C6.4 20.7 4 17.4 4 13.8V11c0-4.4 3.6-8 8-8Z" />
      <path d="M8.5 10.5c1.4-1.6 2.6-2.4 3.5-2.4s2.1.8 3.5 2.4" />
    </svg>
  ),
}

const serviceImages = {
  botox: images.botox,
  weightLoss: images.injectableWeightLoss,
  skinTreatment: images.skin,
  hairRestoration: images.hair,
}

const ServicesSection = () => {
  const [activeService, setActiveService] = useState(services[0])

  return (
    <section className="py-20 sm:py-24">
      <Container>
        <Reveal>
          <SectionIntro
            eyebrow="Signature Services"
            title="An interactive premium treatment showcase instead of a basic service grid."
            description="The active panel changes as patients explore each service, creating a more editorial, conversion-focused experience that feels closer to a luxury healthcare brand than a template."
          />
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="lg:sticky lg:top-8 lg:h-fit">
            <Reveal>
              <div className={`overflow-hidden rounded-[2.6rem] border border-stone-200 bg-gradient-to-br ${activeService.accent} p-6 shadow-[0_30px_90px_rgba(28,25,23,0.08)] sm:p-8`}>
                <MotionDiv
                  key={activeService.title}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="rounded-[2.1rem] border border-white/70 bg-white/65 p-6 backdrop-blur-xl sm:p-8"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-[1.4rem] bg-stone-950 text-white shadow-lg">
                    {icons[activeService.icon]}
                  </div>
                  <p className="mt-8 text-sm font-semibold uppercase tracking-[0.28em] text-stone-500">
                    Featured treatment
                  </p>
                  <h3 className="mt-4 font-display text-5xl leading-none text-stone-950">
                    {activeService.title}
                  </h3>
                  <p className="mt-5 max-w-xl text-lg leading-8 text-stone-600">
                    {activeService.description}
                  </p>

                  <div className="mt-8 overflow-hidden rounded-[1.8rem]">
                    <img
                      src={serviceImages[activeService.icon]}
                      alt={`${activeService.shortTitle} treatment visual`}
                      className="h-56 w-full object-cover"
                    />
                  </div>

                  <div className="mt-8 grid gap-4 sm:grid-cols-2">
                    <div className="rounded-[1.6rem] bg-white/80 p-5">
                      <p className="text-xs uppercase tracking-[0.24em] text-stone-500">
                        Typical duration
                      </p>
                      <p className="mt-3 text-xl font-semibold text-stone-950">
                        {activeService.duration}
                      </p>
                    </div>
                    <div className="rounded-[1.6rem] bg-stone-950 p-5 text-white">
                      <p className="text-xs uppercase tracking-[0.24em] text-stone-400">
                        Best for
                      </p>
                      <p className="mt-3 text-xl font-semibold">{activeService.idealFor}</p>
                    </div>
                  </div>

                  <div className="mt-5 rounded-[1.6rem] border border-white/70 bg-white/70 p-5">
                    <p className="text-xs uppercase tracking-[0.24em] text-stone-500">
                      Expected outcome
                    </p>
                    <p className="mt-3 text-base leading-8 text-stone-700">{activeService.outcome}</p>
                  </div>

                  <Link
                    to={`/services/${activeService.slug}`}
                    className="mt-6 inline-flex rounded-full bg-stone-950 px-5 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-stone-800"
                  >
                    View service page
                  </Link>
                </MotionDiv>
              </div>
            </Reveal>
          </div>

          <div className="space-y-4">
            {services.map((service, index) => {
              const isActive = activeService.title === service.title

              return (
                <Reveal key={service.title} delay={index * 0.06}>
                  <button
                    type="button"
                    onMouseEnter={() => setActiveService(service)}
                    onFocus={() => setActiveService(service)}
                    onClick={() => setActiveService(service)}
                    className={`group block w-full rounded-[2rem] border p-6 text-left transition duration-300 sm:p-7 ${
                      isActive
                        ? 'border-stone-950 bg-stone-950 text-white shadow-[0_32px_90px_rgba(28,25,23,0.16)]'
                        : 'border-stone-200 bg-white hover:-translate-y-1 hover:border-stone-300 hover:shadow-[0_24px_70px_rgba(28,25,23,0.08)]'
                    }`}
                  >
                    <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                      <div className="max-w-2xl">
                        <div
                          className={`flex h-14 w-14 items-center justify-center rounded-[1.2rem] ${
                            isActive ? 'bg-white/10 text-white' : 'bg-stone-100 text-stone-950'
                          }`}
                        >
                          {icons[service.icon]}
                        </div>
                        <h3 className="mt-6 text-3xl font-semibold">{service.title}</h3>
                        <p
                          className={`mt-4 text-base leading-8 ${
                            isActive ? 'text-stone-300' : 'text-stone-600'
                          }`}
                        >
                          {service.description}
                        </p>
                      </div>

                      <div className="sm:min-w-[12rem]">
                        <p
                          className={`text-xs uppercase tracking-[0.24em] ${
                            isActive ? 'text-stone-400' : 'text-stone-500'
                          }`}
                        >
                          Ideal for
                        </p>
                        <p
                          className={`mt-3 text-sm leading-7 ${
                            isActive ? 'text-stone-300' : 'text-stone-600'
                          }`}
                        >
                          {service.idealFor}
                        </p>
                      </div>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-current/10 pt-5">
                      <p
                        className={`text-xs uppercase tracking-[0.24em] ${
                          isActive ? 'text-stone-400' : 'text-stone-500'
                        }`}
                      >
                        {service.duration}
                      </p>
                      <span className={`text-sm font-semibold uppercase tracking-[0.18em] ${isActive ? 'text-white' : 'text-stone-500'}`}>
                        Explore more
                      </span>
                    </div>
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

export default ServicesSection
