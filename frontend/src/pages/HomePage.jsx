import BeforeAfterSection from '../sections/BeforeAfterSection'
import DoctorSection from '../sections/DoctorSection'
import FaqSection from '../sections/FaqSection'
import FinalCtaSection from '../sections/FinalCtaSection'
import HeroSection from '../sections/HeroSection'
import LocationSection from '../sections/LocationSection'
import ServicesSection from '../sections/ServicesSection'
import StatsSection from '../sections/StatsSection'
import TestimonialsSection from '../sections/TestimonialsSection'
import WhyChooseUsSection from '../sections/WhyChooseUsSection'
import PageShell from '../components/PageShell'
import Seo from '../components/Seo'
import { clinicInfo } from '../data/clinic'
import { faqs } from '../data/faqs'

const homepageSchema = [
  {
    '@context': 'https://schema.org',
    '@type': 'MedicalBusiness',
    name: clinicInfo.name,
    description: clinicInfo.description,
    url: clinicInfo.siteUrl,
    telephone: clinicInfo.phone,
    address: {
      '@type': 'PostalAddress',
      ...clinicInfo.address,
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  },
]

const HomePage = () => {
  return (
    <PageShell>
      <Seo
        title="Aesthetic Clinic in Kuala Lumpur | Botox, Weight Loss, Skin & Hair | Nexus Clinic"
        description="Nexus Clinic is a doctor-led aesthetic clinic in Kuala Lumpur offering Botox, skin treatment, medical weight loss, and hair restoration with personalised consultation-led care."
        path="/"
        schema={homepageSchema}
      />

      <main id="top">
        <HeroSection />
        <StatsSection />
        <ServicesSection />
        <WhyChooseUsSection />
        <BeforeAfterSection />
        <DoctorSection />
        <TestimonialsSection />
        <FaqSection />
        <LocationSection />
        <FinalCtaSection />
      </main>
    </PageShell>
  )
}

export default HomePage
