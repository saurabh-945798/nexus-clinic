import * as FramerMotion from 'framer-motion'
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import Button from '../components/Button'
import Container from '../components/Container'
import { branding } from '../data/branding'
import { clinicInfo } from '../data/clinic'
import { images } from '../data/images'

const MotionDiv = FramerMotion.motion.div
const MotionSpan = FramerMotion.motion.span
const MotionP = FramerMotion.motion.p

const checklist = [
  'Doctor-led consultations with clear treatment suitability',
  'Natural outcomes prioritised over overfilled trends',
  'Face, skin, body, and hair plans tailored to your goals',
]

const trustMarks = ['5000+ patients', '15+ years experience', 'MOH-aligned care']

const heroWords = ['Doctor-led', 'Aesthetic', '&', 'Weight', 'Loss', 'Clinic', 'in', 'Kuala Lumpur']

const floatingCards = [
  {
    label: 'Injectables',
    title: 'Refined facial balancing',
    copy: 'Subtle enhancement with doctor-led precision.',
    className: 'left-0 top-24 md:left-6',
  },
  {
    label: 'Skin',
    title: 'Clinical glow restoration',
    copy: 'Laser and skin plans shaped around real concerns.',
    className: 'right-0 top-6 md:right-10',
  },
  {
    label: 'Weight Loss',
    title: 'Structured transformation',
    copy: 'A medical program with measurable progress.',
    className: 'bottom-6 left-10 md:left-20',
  },
]

const HeroSection = () => {
  const sectionRef = useRef(null)
  const { scrollYProgress } = FramerMotion.useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  const orbY = FramerMotion.useTransform(scrollYProgress, [0, 1], [0, 180])
  const panelY = FramerMotion.useTransform(scrollYProgress, [0, 1], [0, -80])
  const panelRotate = FramerMotion.useTransform(scrollYProgress, [0, 1], [0, -4])
  const foregroundY = FramerMotion.useTransform(scrollYProgress, [0, 1], [0, -45])

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen overflow-hidden bg-[linear-gradient(180deg,#f7f1e9_0%,#fbf8f3_46%,#f5efe8_100%)] pb-16 pt-12 sm:pb-20 sm:pt-14 lg:pb-24 lg:pt-16"
    >
      <MotionDiv
        style={{ y: orbY }}
        className="absolute left-[-7rem] top-[-2rem] h-72 w-72 rounded-full bg-amber-200/50 blur-3xl"
      />
      <MotionDiv
        style={{ y: panelY }}
        className="absolute right-[-6rem] top-24 h-80 w-80 rounded-full bg-rose-200/45 blur-3xl"
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.82),_rgba(255,255,255,0)_34%)]" />
      <div className="absolute inset-x-0 top-0 h-px bg-white/70" />

      <Container className="relative z-10">
        <div className="grid min-h-[calc(100vh-9rem)] items-center gap-16 py-8 lg:grid-cols-[0.95fr_1.05fr] lg:py-12">
          <div className="max-w-3xl">
            <MotionDiv
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="inline-flex items-center gap-2 rounded-full border border-stone-200/80 bg-white/75 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-stone-600 shadow-sm backdrop-blur"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              {branding.tagline}
            </MotionDiv>

            <div className="mt-8 flex flex-wrap gap-x-3 gap-y-1">
              {heroWords.map((word, index) => (
                <MotionSpan
                  key={`${word}-${index}`}
                  initial={{ opacity: 0, y: 38, filter: 'blur(10px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  transition={{ duration: 0.65, delay: 0.06 * index, ease: [0.22, 1, 0.36, 1] }}
                  className="font-display text-5xl leading-none tracking-[-0.04em] text-stone-950 sm:text-6xl lg:text-7xl xl:text-[5.8rem]"
                >
                  {word}
                </MotionSpan>
              ))}
            </div>

            <MotionP
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.45 }}
              className="mt-8 max-w-2xl text-lg leading-8 text-stone-600 sm:text-xl"
            >
              A premium doctor-led clinic for injectables, skin rejuvenation, medical weight
              loss, and hair restoration. Every plan is built around safety, restraint, and
              elegant natural-looking results.
            </MotionP>

            <MotionDiv
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.55 }}
              className="mt-10 flex flex-col gap-4 sm:flex-row"
            >
              <Button href="#consultation">Book Free Consultation</Button>
              <Button href={clinicInfo.whatsapp} variant="secondary">
                WhatsApp Us
              </Button>
            </MotionDiv>

            <MotionDiv
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.68 }}
              className="mt-10 grid gap-3 sm:grid-cols-3"
            >
              {trustMarks.map((item) => (
                <div
                  key={item}
                  className="rounded-full border border-white/70 bg-white/60 px-4 py-3 text-center text-xs font-semibold uppercase tracking-[0.2em] text-stone-600 backdrop-blur"
                >
                  {item}
                </div>
              ))}
            </MotionDiv>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {checklist.map((item, index) => (
                <MotionDiv
                  key={item}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, delay: 0.82 + index * 0.1 }}
                  className="rounded-[1.8rem] border border-white/80 bg-white/70 p-5 shadow-[0_24px_70px_rgba(28,25,23,0.06)] backdrop-blur"
                >
                  <p className="text-sm leading-7 text-stone-700">{item}</p>
                </MotionDiv>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-stone-500">
              <Link to="/services/botox" className="rounded-full border border-stone-200 bg-white/70 px-4 py-2 transition hover:border-stone-300 hover:text-stone-950">
                Botox Kuala Lumpur
              </Link>
              <Link to="/services/weight-loss" className="rounded-full border border-stone-200 bg-white/70 px-4 py-2 transition hover:border-stone-300 hover:text-stone-950">
                Weight Loss Kuala Lumpur
              </Link>
              <Link to="/services/skin-treatment" className="rounded-full border border-stone-200 bg-white/70 px-4 py-2 transition hover:border-stone-300 hover:text-stone-950">
                Skin Treatment Kuala Lumpur
              </Link>
              <Link to="/services/hair-restoration" className="rounded-full border border-stone-200 bg-white/70 px-4 py-2 transition hover:border-stone-300 hover:text-stone-950">
                Hair Restoration Kuala Lumpur
              </Link>
            </div>
          </div>

          <div className="relative min-h-[38rem] lg:min-h-[46rem]">
            <MotionDiv
              style={{ y: panelY, rotate: panelRotate }}
              className="absolute inset-x-5 top-10 h-[70%] rounded-[2.8rem] border border-white/80 bg-[linear-gradient(145deg,rgba(255,255,255,0.7),rgba(255,255,255,0.22))] shadow-[0_40px_130px_rgba(54,42,33,0.16)] backdrop-blur-xl"
            />
            <MotionDiv
              style={{ y: foregroundY }}
              className="absolute inset-x-0 top-0 h-[78%] overflow-hidden rounded-[3rem] border border-white/80 shadow-[0_40px_140px_rgba(54,42,33,0.22)]"
            >
              <img
                src={images.hero}
                alt="Premium facial lifting treatment visual at Nexus Clinic"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(59,39,24,0.18),rgba(42,28,18,0.55))]" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.42),_rgba(255,255,255,0)_34%)]" />
              <div className="relative flex h-full flex-col justify-between rounded-[2.4rem] border border-white/20 bg-[linear-gradient(180deg,rgba(255,255,255,0.18),rgba(255,255,255,0.02))] p-6 text-white">
                <div className="flex items-center justify-between">
                  <span className="rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs uppercase tracking-[0.28em] backdrop-blur">
                    Signature Consultation
                  </span>
                  <span className="rounded-full bg-white/10 px-4 py-2 text-xs uppercase tracking-[0.24em] text-white/75">
                    By appointment
                  </span>
                </div>

                <div className="max-w-md">
                  <p className="font-display text-5xl leading-[0.95] sm:text-6xl">
                    Calm luxury. Clinical judgement. Results that still look like you.
                  </p>
                  <p className="mt-6 max-w-sm text-base leading-7 text-white/80">
                    A homepage concept with editorial composition, layered glass panels, and
                    deeper motion for a more elevated first impression.
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-[1.8rem] border border-white/20 bg-black/15 p-5 backdrop-blur">
                    <p className="text-xs uppercase tracking-[0.24em] text-white/70">Focus</p>
                    <p className="mt-3 text-xl font-semibold">Subtle facial harmony</p>
                  </div>
                  <div className="rounded-[1.8rem] border border-white/20 bg-white/10 p-5 backdrop-blur">
                    <p className="text-xs uppercase tracking-[0.24em] text-white/70">Approach</p>
                    <p className="mt-3 text-xl font-semibold">Evidence-based treatment plans</p>
                  </div>
                </div>
              </div>
            </MotionDiv>

            {floatingCards.map((card, index) => (
              <MotionDiv
                key={card.title}
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.9 + index * 0.1 }}
                className={`absolute z-20 w-56 rounded-[1.8rem] border border-white/75 bg-white/72 p-4 shadow-[0_24px_70px_rgba(28,25,23,0.12)] backdrop-blur-xl ${card.className}`}
              >
                <p className="text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-stone-500">
                  {card.label}
                </p>
                <p className="mt-2 text-lg font-semibold text-stone-950">{card.title}</p>
                <p className="mt-2 text-sm leading-6 text-stone-600">{card.copy}</p>
              </MotionDiv>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}

export default HeroSection
