import AnimatedCounter from '../components/AnimatedCounter'
import Container from '../components/Container'
import Reveal from '../components/Reveal'

const stats = [
  { value: 5000, suffix: '+', label: 'Patients treated' },
  { value: 15, suffix: '+', label: 'Years experience' },
  { value: 98, suffix: '%', label: 'Patient satisfaction' },
]

const StatsSection = () => {
  return (
    <section className="py-20 sm:py-24">
      <Container>
        <Reveal className="rounded-[2.5rem] border border-stone-200/70 bg-[linear-gradient(180deg,#fffdf9_0%,#f7f2eb_100%)] p-8 shadow-[0_28px_80px_rgba(28,25,23,0.06)] sm:p-10 lg:p-14">
          <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
            <div className="max-w-xl">
              <p className="text-sm font-semibold uppercase tracking-[0.32em] text-stone-500">
                Trusted outcomes
              </p>
              <h2 className="mt-4 font-display text-4xl leading-tight text-stone-950 sm:text-5xl">
                Clinical credibility with a luxury patient experience.
              </h2>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {stats.map((stat) => (
                <AnimatedCounter key={stat.label} {...stat} />
              ))}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}

export default StatsSection
