import Reveal from '../components/Reveal'
import Container from '../components/Container'
import SectionIntro from '../components/SectionIntro'
import { clinicInfo } from '../data/clinic'
import { images } from '../data/images'

const LocationSection = () => {
  return (
    <section className="py-20 sm:py-24">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[0.92fr_1.08fr]">
          <Reveal>
            <SectionIntro
              eyebrow="Location & Contact"
              title="Visit Nexus Clinic in the heart of Kuala Lumpur."
              description="For consultations and treatment enquiries, patients can reach the clinic directly by phone, WhatsApp, or email and plan their visit with clearer location details."
            />
            <div className="mt-8 rounded-[2.3rem] border border-stone-200 bg-white p-8 shadow-[0_20px_70px_rgba(28,25,23,0.06)]">
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-stone-500">
                Kuala Lumpur Clinic
              </p>
              <p className="mt-5 text-lg leading-8 text-stone-700">
                {clinicInfo.address.streetAddress}, {clinicInfo.address.addressLocality},{' '}
                {clinicInfo.address.postalCode}, Malaysia
              </p>
              <p className="mt-4 text-base leading-8 text-stone-600">
                A central Kuala Lumpur location makes it easier for patients seeking Botox, skin
                treatment, medical weight loss, and hair restoration under one doctor-led clinic
                brand.
              </p>
              <div className="mt-6 overflow-hidden rounded-[1.8rem]">
                <img
                  src={images.homeCare}
                  alt="Skincare and aesthetic self-care visual associated with Nexus Clinic treatments"
                  className="h-56 w-full object-cover"
                />
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="overflow-hidden rounded-[2.5rem] border border-stone-200 bg-[linear-gradient(180deg,#f8f1e8_0%,#fffefb_100%)] p-8 shadow-[0_24px_80px_rgba(28,25,23,0.06)]">
              <div className="mb-6 overflow-hidden rounded-[1.8rem]">
                <img
                  src={images.weightLoss}
                  alt="Body composition and waist measurement visual related to Nexus Clinic weight loss support"
                  className="h-64 w-full object-cover"
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-[1.8rem] bg-stone-950 p-6 text-white">
                  <p className="text-xs uppercase tracking-[0.22em] text-stone-400">Call</p>
                  <p className="mt-3 text-xl font-semibold">{clinicInfo.phone}</p>
                  <p className="mt-2 text-sm text-stone-300">{clinicInfo.alternatePhone}</p>
                </div>
                <div className="rounded-[1.8rem] bg-white/85 p-6">
                  <p className="text-xs uppercase tracking-[0.22em] text-stone-500">Email</p>
                  <p className="mt-3 text-xl font-semibold text-stone-950">{clinicInfo.email}</p>
                  <p className="mt-2 text-sm text-stone-600">WhatsApp available for quick enquiries</p>
                </div>
              </div>

              <div className="mt-6 rounded-[2rem] bg-white/80 p-6">
                <p className="text-xs uppercase tracking-[0.24em] text-stone-500">
                  Clinic hours
                </p>
                <div className="mt-4 space-y-2 text-base leading-8 text-stone-700">
                  {clinicInfo.hours.map((item) => (
                    <p key={item}>{item}</p>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}

export default LocationSection
