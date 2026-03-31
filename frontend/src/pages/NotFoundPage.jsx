import { Link } from 'react-router-dom'
import Container from '../components/Container'
import PageShell from '../components/PageShell'
import Seo from '../components/Seo'

const NotFoundPage = () => {
  return (
    <PageShell>
      <Seo
        title="Page Not Found | Nexus Clinic"
        description="The requested page could not be found."
        path="/404"
        robots="noindex,nofollow"
      />

      <main>
        <Container className="py-24 sm:py-32">
          <div className="max-w-3xl rounded-[2.8rem] border border-stone-200 bg-white p-8 shadow-[0_24px_80px_rgba(28,25,23,0.06)] sm:p-10">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-stone-500">
              404
            </p>
            <h1 className="mt-5 font-display text-5xl leading-none text-stone-950 sm:text-6xl">
              The page you requested is not available.
            </h1>
            <p className="mt-6 text-lg leading-8 text-stone-600">
              Continue to the homepage or explore one of the main treatment pages.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/"
                className="rounded-full bg-stone-950 px-5 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-stone-800"
              >
                Go home
              </Link>
              <Link
                to="/services/botox"
                className="rounded-full border border-stone-300 bg-white px-5 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-stone-700 transition hover:border-stone-400 hover:text-stone-950"
              >
                View services
              </Link>
            </div>
          </div>
        </Container>
      </main>
    </PageShell>
  )
}

export default NotFoundPage
