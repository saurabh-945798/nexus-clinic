import { Link, useParams } from 'react-router-dom'
import Container from '../components/Container'
import PageShell from '../components/PageShell'
import Reveal from '../components/Reveal'
import Seo from '../components/Seo'
import { clinicInfo } from '../data/clinic'
import { images } from '../data/images'
import { serviceMap, services } from '../data/services'

const serviceImages = {
  botox: images.botox,
  'weight-loss': images.injectableWeightLoss,
  'skin-treatment': images.skin,
  'hair-restoration': images.hair,
}

const ServicePage = () => {
  const { slug } = useParams()
  const service = serviceMap[slug]

  if (!service) {
    return (
      <PageShell>
        <Seo
          title="Service Not Found | Nexus Clinic"
          description="The requested treatment page could not be found."
          path="/404"
          robots="noindex,nofollow"
        />
        <Container className="py-24">
          <h1 className="font-display text-5xl text-stone-950">Service not found</h1>
          <p className="mt-4 text-lg text-stone-600">
            The requested treatment page is not available.
          </p>
          <Link
            to="/"
            className="mt-8 inline-flex rounded-full bg-stone-950 px-5 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-stone-800"
          >
            Back to homepage
          </Link>
        </Container>
      </PageShell>
    )
  }

  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'MedicalClinic',
      name: clinicInfo.name,
      description: clinicInfo.description,
      url: `${clinicInfo.siteUrl.replace(/\/$/, '')}/services/${service.slug}`,
      telephone: clinicInfo.phone,
      email: clinicInfo.email,
      address: {
        '@type': 'PostalAddress',
        ...clinicInfo.address,
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: service.faq.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    },
  ]

  return (
    <PageShell>
      <Seo
        title={service.seoTitle}
        description={service.metaDescription}
        path={`/services/${service.slug}`}
        schema={schema}
      />

      <main>
        <section className={`bg-gradient-to-br ${service.accent} py-20 sm:py-24`}>
          <Container>
            <Reveal>
              <div className="max-w-4xl rounded-[2.8rem] border border-white/70 bg-white/70 p-8 shadow-[0_28px_90px_rgba(28,25,23,0.08)] backdrop-blur-xl sm:p-10">
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-stone-500">
                  {service.shortTitle}
                </p>
                <h1 className="mt-5 font-display text-5xl leading-none text-stone-950 sm:text-6xl">
                  {service.title} at a doctor-led clinic in Kuala Lumpur
                </h1>
                <p className="mt-6 text-lg leading-8 text-stone-600">{service.intro}</p>
                <div className="mt-8 overflow-hidden rounded-[2rem]">
                  <img
                    src={serviceImages[service.slug]}
                    alt={`${service.shortTitle} visual at Nexus Clinic`}
                    className="h-72 w-full object-cover"
                  />
                </div>
                <div className="mt-8 flex flex-wrap gap-3">
                  <span className="rounded-full bg-stone-950 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-white">
                    {service.duration}
                  </span>
                  <span className="rounded-full bg-white/85 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-stone-600">
                    {service.idealFor}
                  </span>
                </div>
              </div>
            </Reveal>
          </Container>
        </section>

        <section className="py-20 sm:py-24">
          <Container>
            <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr]">
              <Reveal>
                <div className="rounded-[2.4rem] border border-stone-200 bg-white p-8 shadow-[0_20px_70px_rgba(28,25,23,0.06)]">
                  <h2 className="font-display text-4xl text-stone-950 sm:text-5xl">
                    What to expect from {service.shortTitle.toLowerCase()}
                  </h2>
                  <p className="mt-5 text-lg leading-8 text-stone-600">
                    Consultation-led treatment starts with suitability, goals, and realistic
                    planning. Patients should understand the expected outcome, likely timeline, and
                    how the treatment fits their wider concerns before they proceed.
                  </p>
                  <div className="mt-8 space-y-4">
                    {service.benefits.map((item) => (
                      <div
                        key={item}
                        className="rounded-[1.6rem] bg-stone-50 p-5 text-base leading-8 text-stone-700"
                      >
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.08}>
                <div className="rounded-[2.4rem] border border-stone-200 bg-stone-950 p-8 text-white shadow-[0_28px_90px_rgba(28,25,23,0.14)]">
                  <p className="text-sm font-semibold uppercase tracking-[0.28em] text-stone-400">
                    Consultation Focus
                  </p>
                  <h2 className="mt-5 font-display text-4xl leading-tight text-white">
                    {service.outcome}
                  </h2>
                  <p className="mt-6 text-base leading-8 text-stone-300">
                    The consultation is where treatment suitability, aesthetic restraint, and a
                    personalised plan come together. The goal is to help patients move forward with
                    clarity, not pressure.
                  </p>
                  <div className="mt-8 rounded-[1.8rem] border border-white/10 bg-white/5 p-5">
                    <p className="text-xs uppercase tracking-[0.22em] text-stone-400">
                      Contact Nexus Clinic
                    </p>
                    <p className="mt-3 text-base leading-8 text-stone-200">
                      {clinicInfo.phone} | {clinicInfo.email}
                    </p>
                  </div>

                  {service.slug === 'weight-loss' ? (
                    <div className="mt-6 overflow-hidden rounded-[1.8rem]">
                      <img
                        src={images.bodyGoal}
                        alt="Patient-focused weight loss goal visual"
                        className="h-52 w-full object-cover"
                      />
                    </div>
                  ) : null}
                </div>
              </Reveal>
            </div>
          </Container>
        </section>

        <section className="pb-20 sm:pb-24">
          <Container>
            <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
              <Reveal>
                <div className="rounded-[2.4rem] border border-stone-200 bg-[linear-gradient(180deg,#fffefb_0%,#f5eee5_100%)] p-8 shadow-[0_22px_70px_rgba(28,25,23,0.06)]">
                  <h2 className="font-display text-4xl text-stone-950">
                    Frequently asked questions
                  </h2>
                  <div className="mt-8 space-y-4">
                    {service.faq.map((item) => (
                      <div key={item.question} className="rounded-[1.6rem] bg-white/80 p-5">
                        <h3 className="text-lg font-semibold text-stone-950">{item.question}</h3>
                        <p className="mt-3 text-base leading-8 text-stone-600">{item.answer}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.08}>
                <div className="rounded-[2.4rem] border border-stone-200 bg-white p-8 shadow-[0_22px_70px_rgba(28,25,23,0.06)]">
                  <h2 className="font-display text-4xl text-stone-950">Explore related services</h2>
                  <div className="mt-8 grid gap-4">
                    {services
                      .filter((item) => item.slug !== service.slug)
                      .map((item) => (
                        <Link
                          key={item.slug}
                          to={`/services/${item.slug}`}
                          className="rounded-[1.6rem] border border-stone-200 p-5 transition hover:border-stone-300 hover:shadow-[0_18px_50px_rgba(28,25,23,0.06)]"
                        >
                          <p className="text-lg font-semibold text-stone-950">{item.shortTitle}</p>
                          <p className="mt-3 text-base leading-8 text-stone-600">
                            {item.description}
                          </p>
                        </Link>
                      ))}
                  </div>
                </div>
              </Reveal>
            </div>
          </Container>
        </section>
      </main>
    </PageShell>
  )
}

export default ServicePage
