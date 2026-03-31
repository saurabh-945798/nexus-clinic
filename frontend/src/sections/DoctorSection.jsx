import Reveal from '../components/Reveal'
import Container from '../components/Container'
import { clinicInfo } from '../data/clinic'
import { images } from '../data/images'

const DoctorSection = () => {
  return (
    <section className="py-20 sm:py-24">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <div className="overflow-hidden rounded-[2.6rem] border border-stone-200 bg-stone-950 p-8 text-white shadow-[0_28px_90px_rgba(28,25,23,0.14)] sm:p-10">
              <p className="text-sm font-semibold uppercase tracking-[0.32em] text-stone-400">
                Doctor-Led Care
              </p>
              <h2 className="mt-5 font-display text-5xl leading-none text-white sm:text-6xl">
                Medical judgement is part of the luxury experience.
              </h2>
              <p className="mt-6 text-lg leading-8 text-stone-300">
                Patients come for results, but they stay for the clarity of the consultation,
                honest guidance, and a treatment plan that feels considered from the start.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="rounded-[2.6rem] border border-stone-200 bg-[linear-gradient(180deg,#fffefb_0%,#f5eee5_100%)] p-8 shadow-[0_24px_80px_rgba(28,25,23,0.06)] sm:p-10">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-stone-500">
                Clinical Approach
              </p>
              <h3 className="mt-5 font-display text-5xl leading-none text-stone-950">
                {clinicInfo.doctor.name}
              </h3>
              <p className="mt-3 text-lg font-semibold text-stone-700">
                {clinicInfo.doctor.credentials}
              </p>
              <p className="mt-3 text-base leading-8 text-stone-600">
                {clinicInfo.doctor.experience}
              </p>

              <div className="mt-8 rounded-[2rem] bg-white/85 p-6">
                <div className="overflow-hidden rounded-[1.6rem]">
                  <img
                    src={images.consultation}
                    alt="Doctor-led facial consultation at Nexus Clinic"
                    className="h-64 w-full object-cover"
                  />
                </div>
                <p className="text-xs uppercase tracking-[0.24em] text-stone-500">
                  Treatment Philosophy
                </p>
                <p className="mt-4 text-lg leading-8 text-stone-700">
                  {clinicInfo.doctor.philosophy}
                </p>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                {['Doctor-led consultation', 'Natural results focus', 'Personalised planning'].map(
                  (item) => (
                    <div
                      key={item}
                      className="rounded-[1.5rem] bg-white/80 p-5 text-sm font-semibold text-stone-700"
                    >
                      {item}
                    </div>
                  ),
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}

export default DoctorSection
