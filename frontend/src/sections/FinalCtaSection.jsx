import * as FramerMotion from 'framer-motion'
import Button from '../components/Button'
import Container from '../components/Container'
import Reveal from '../components/Reveal'
import { clinicInfo } from '../data/clinic'

const MotionDiv = FramerMotion.motion.div

const chips = ['Doctor-led planning', 'Private consultation', 'WhatsApp response support']

const FinalCtaSection = () => {
  return (
    <section id="consultation" className="pb-20 pt-20 sm:pb-24 sm:pt-24">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-[3rem] border border-stone-200 bg-[linear-gradient(135deg,#171311_0%,#2d241f_55%,#57483c_100%)] px-6 py-12 text-white shadow-[0_32px_100px_rgba(28,25,23,0.18)] sm:px-10 lg:px-14 lg:py-16">
            <MotionDiv
              animate={{ x: [0, 24, 0], y: [0, -18, 0] }}
              transition={{ duration: 12, repeat: Number.POSITIVE_INFINITY, ease: 'easeInOut' }}
              className="absolute -left-10 top-0 h-48 w-48 rounded-full bg-amber-300/15 blur-3xl"
            />
            <MotionDiv
              animate={{ x: [0, -18, 0], y: [0, 22, 0] }}
              transition={{ duration: 14, repeat: Number.POSITIVE_INFINITY, ease: 'easeInOut' }}
              className="absolute -right-10 bottom-0 h-56 w-56 rounded-full bg-rose-200/15 blur-3xl"
            />

            <div className="relative grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.32em] text-stone-300">
                  Private Consultation
                </p>
                <h2 className="mt-5 font-display text-4xl leading-tight sm:text-5xl lg:text-6xl">
                  Start Your Transformation Today
                </h2>
                <p className="mt-6 max-w-2xl text-lg leading-8 text-stone-300">
                  Book a premium consultation experience designed to feel calm, tailored, and
                  medically grounded from the first conversation.
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  {chips.map((chip) => (
                    <span
                      key={chip}
                      className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-stone-200 backdrop-blur"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-[2.2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl sm:p-8">
                <p className="text-xs uppercase tracking-[0.24em] text-stone-400">
                  Consultation Experience
                </p>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-[1.6rem] bg-white/10 p-5">
                    <p className="text-xs uppercase tracking-[0.22em] text-stone-400">Format</p>
                    <p className="mt-3 text-lg font-semibold">Goal-led assessment</p>
                  </div>
                  <div className="rounded-[1.6rem] bg-white/10 p-5">
                    <p className="text-xs uppercase tracking-[0.22em] text-stone-400">Tone</p>
                    <p className="mt-3 text-lg font-semibold">Clear and personalised</p>
                  </div>
                </div>

                <div className="mt-6 flex flex-col gap-4 sm:flex-row">
                  <Button
                    href="#top"
                    variant="light"
                    showIcon={false}
                  >
                    Book Consultation
                  </Button>
                  <Button
                    href={clinicInfo.whatsapp}
                    variant="secondary"
                    showIcon={false}
                    className="border-white/20 bg-white text-stone-950 shadow-[0_18px_50px_rgba(0,0,0,0.12)] hover:bg-stone-100"
                  >
                    WhatsApp Us
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}

export default FinalCtaSection
