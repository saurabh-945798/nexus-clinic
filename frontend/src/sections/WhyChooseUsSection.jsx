import Container from '../components/Container'
import Reveal from '../components/Reveal'

const storySteps = [
  {
    step: '01',
    title: 'Doctor-led assessment first',
    description:
      'Every recommendation starts with suitability, anatomy, history, and realistic goals instead of selling a fixed package.',
  },
  {
    step: '02',
    title: 'Evidence and restraint guide the plan',
    description:
      'The premium feel comes from what is left out as much as what is included. Safer decisions create more elegant results.',
  },
  {
    step: '03',
    title: 'Visible outcomes, carefully managed',
    description:
      'Patients get a clearer sense of timeline, downtime, and maintenance so the experience feels composed from first consultation to follow-up.',
  },
]

const WhyChooseUsSection = () => {
  return (
    <section className="py-20 sm:py-24">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="lg:sticky lg:top-8 lg:h-fit">
            <Reveal>
              <div className="overflow-hidden rounded-[2.7rem] border border-stone-200 bg-stone-950 p-8 text-white shadow-[0_30px_90px_rgba(28,25,23,0.16)] sm:p-10">
                <p className="text-sm font-semibold uppercase tracking-[0.32em] text-stone-400">
                  Trust Story
                </p>
                <h2 className="mt-5 font-display text-5xl leading-none text-white sm:text-6xl">
                  Why patients choose a doctor-led consultation process.
                </h2>
                <p className="mt-6 text-lg leading-8 text-stone-300">
                  The premium experience comes from clarity, restraint, and a treatment plan that
                  feels tailored rather than rushed.
                </p>

                <div className="mt-10 rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur">
                  <p className="text-xs uppercase tracking-[0.24em] text-stone-400">
                    What patients want to feel
                  </p>
                  <div className="mt-5 space-y-4">
                    {['Safe', 'Understood', 'Not oversold', 'Elegant results'].map((item) => (
                      <div key={item} className="flex items-center gap-3">
                        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white">
                          +
                        </span>
                        <p className="text-base text-stone-200">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="relative">
            <div className="absolute left-5 top-0 hidden h-full w-px bg-[linear-gradient(180deg,rgba(41,37,36,0.08),rgba(41,37,36,0.3),rgba(41,37,36,0.08))] sm:block" />
            <div className="space-y-6">
              {storySteps.map((step, index) => (
                <Reveal key={step.step} delay={index * 0.08}>
                  <article className="relative rounded-[2.3rem] border border-stone-200 bg-[linear-gradient(180deg,#fffefb_0%,#f7f0e7_100%)] p-7 shadow-[0_22px_70px_rgba(28,25,23,0.06)] sm:ml-10 sm:p-8">
                    <div className="absolute left-[-2.85rem] top-8 hidden h-10 w-10 items-center justify-center rounded-full border border-stone-200 bg-white text-xs font-semibold tracking-[0.2em] text-stone-500 sm:flex">
                      {step.step}
                    </div>
                    <p className="text-sm font-semibold uppercase tracking-[0.3em] text-stone-500">
                      Principle {step.step}
                    </p>
                    <h3 className="mt-5 font-display text-4xl leading-tight text-stone-950">
                      {step.title}
                    </h3>
                    <p className="mt-5 max-w-2xl text-lg leading-8 text-stone-600">
                      {step.description}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default WhyChooseUsSection
