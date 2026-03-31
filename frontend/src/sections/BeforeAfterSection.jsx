import { useState } from 'react'
import * as FramerMotion from 'framer-motion'
import Container from '../components/Container'
import Reveal from '../components/Reveal'
import SectionIntro from '../components/SectionIntro'
import { images } from '../data/images'

const MotionDiv = FramerMotion.motion.div

const BeforeAfterSection = () => {
  const [position, setPosition] = useState(54)

  return (
    <section className="py-20 sm:py-24">
      <Container>
        <Reveal>
          <SectionIntro
            eyebrow="Before & After"
            title="A closer look at subtle, consultation-led transformation."
            description="Before-and-after storytelling works best when it feels measured, realistic, and aligned with the kind of natural-looking improvement patients actually want."
            align="center"
          />
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal>
            <div className="overflow-hidden rounded-[2.7rem] border border-stone-200 bg-white shadow-[0_30px_90px_rgba(28,25,23,0.08)]">
              <div className="relative h-[28rem] overflow-hidden sm:h-[36rem]">
                <div className="absolute inset-0">
                  <img
                    src={images.acneScar}
                    alt="Before skin condition with visible acne scarring"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(160deg,rgba(56,37,28,0.55),rgba(56,37,28,0.2))]" />
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.25),_transparent_32%)]" />
                  <div className="absolute left-6 top-6 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-white backdrop-blur">
                    Before
                  </div>
                  <div className="absolute bottom-6 left-6 max-w-sm text-white">
                    <p className="font-display text-4xl leading-tight sm:text-5xl">
                      Uneven tone, visible fatigue, and softer contour definition.
                    </p>
                  </div>
                </div>

                <div
                  className="absolute inset-y-0 right-0 overflow-hidden"
                  style={{ width: `${100 - position}%` }}
                >
                  <div
                    className="absolute inset-0 min-w-full"
                    style={{ right: 0 }}
                  >
                    <img
                      src={images.skin}
                      alt="After aesthetic skin treatment with brighter, smoother complexion"
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-[linear-gradient(160deg,rgba(173,121,88,0.15),rgba(99,62,43,0.28))]" />
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.35),_transparent_32%)]" />
                    <div className="absolute right-6 top-6 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-white backdrop-blur">
                      After
                    </div>
                    <div className="absolute bottom-6 right-6 max-w-sm text-right text-white">
                      <p className="font-display text-4xl leading-tight sm:text-5xl">
                        Refreshed skin clarity, brighter tone, and refined balance.
                      </p>
                    </div>
                  </div>
                </div>

                <div
                  className="absolute inset-y-0 z-20"
                  style={{ left: `${position}%`, transform: 'translateX(-50%)' }}
                >
                  <div className="relative h-full w-px bg-white/90 shadow-[0_0_40px_rgba(255,255,255,0.8)]" />
                  <MotionDiv
                    drag="x"
                    dragMomentum={false}
                    dragConstraints={{ left: 0, right: 0 }}
                    onDrag={(_, info) => {
                      setPosition((current) =>
                        Math.min(88, Math.max(12, current + info.delta.x / 6)),
                      )
                    }}
                    className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 cursor-grab items-center justify-center rounded-full border border-white/80 bg-white/85 text-stone-950 shadow-[0_20px_50px_rgba(28,25,23,0.18)] backdrop-blur active:cursor-grabbing"
                  >
                    <span className="text-xl">||</span>
                  </MotionDiv>
                </div>

                <input
                  type="range"
                  min="12"
                  max="88"
                  value={position}
                  onChange={(event) => setPosition(Number(event.target.value))}
                  className="absolute bottom-5 left-1/2 z-30 w-[calc(100%-2.5rem)] -translate-x-1/2 accent-stone-950"
                  aria-label="Before and after comparison slider"
                />
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="flex h-full flex-col justify-between rounded-[2.5rem] border border-stone-200 bg-[linear-gradient(180deg,#fffdf9_0%,#f4ece3_100%)] p-8 shadow-[0_24px_80px_rgba(28,25,23,0.06)]">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-stone-500">
                  Transformation Story
                </p>
                <h3 className="mt-5 font-display text-4xl leading-tight text-stone-950">
                  Refined outcomes should still look believable up close.
                </h3>
              </div>

              <div className="mt-8 space-y-5">
                {[
                  'Use consistent lighting, framing, and crop across patient visuals.',
                  'Add treatment name, sessions, and indicative timeline below the slider.',
                  'Keep the tone measured. Premium clinics communicate refinement, not exaggeration.',
                ].map((point) => (
                  <div key={point} className="rounded-[1.6rem] bg-white/80 p-5">
                    <p className="text-base leading-8 text-stone-700">{point}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-[1.6rem] bg-stone-950 p-5 text-white">
                  <p className="text-xs uppercase tracking-[0.24em] text-stone-400">Plan</p>
                  <p className="mt-3 text-lg font-semibold">Skin rejuvenation + injectables</p>
                </div>
                <div className="rounded-[1.6rem] bg-white/80 p-5">
                  <p className="text-xs uppercase tracking-[0.24em] text-stone-500">Timeline</p>
                  <p className="mt-3 text-lg font-semibold text-stone-950">8-12 weeks visual refinement</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}

export default BeforeAfterSection
