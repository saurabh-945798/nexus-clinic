import { useEffect, useState } from 'react'
import * as FramerMotion from 'framer-motion'
import { Link, NavLink } from 'react-router-dom'
import logoImage from '../assets/logo_nexus1-1.webp'
import Button from './Button'
import Container from './Container'
import { branding } from '../data/branding'

const MotionDiv = FramerMotion.motion.div

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Botox', to: '/services/botox' },
  { label: 'Weight Loss', to: '/services/weight-loss' },
  { label: 'Skin', to: '/services/skin-treatment' },
  { label: 'Hair', to: '/services/hair-restoration' },
]

const PageShell = ({ children }) => {
  const [menuOpen, setMenuOpen] = useState(false)
  const [isCompact, setIsCompact] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setIsCompact(window.scrollY > 24)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navLinkClassName = ({ isActive }) =>
    `relative rounded-full px-4 py-2 text-sm font-medium transition ${
      isActive
        ? 'bg-stone-950 text-white shadow-[0_10px_25px_rgba(28,25,23,0.16)]'
        : 'text-stone-600 hover:bg-stone-100 hover:text-stone-950'
    }`

  return (
    <div className="min-h-screen bg-[#fcfaf7] text-stone-900">
      <div className="sticky top-0 z-50 px-3 pt-3 sm:px-4">
        <MotionDiv
          animate={{
            paddingTop: isCompact ? 10 : 14,
            paddingBottom: isCompact ? 10 : 14,
            borderRadius: isCompact ? 28 : 34,
            boxShadow: isCompact
              ? '0 20px 50px rgba(28,25,23,0.10)'
              : '0 14px 40px rgba(28,25,23,0.06)',
          }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-7xl border border-stone-200/70 bg-[rgba(252,250,247,0.84)] px-4 backdrop-blur-xl sm:px-6"
        >
          <Container className="flex items-center justify-between px-0 sm:px-0 lg:px-0">
            <Link to="/" className="flex min-w-0 items-center gap-3 sm:gap-4">
              <MotionDiv
                animate={{
                  width: isCompact ? 110 : 138,
                }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="shrink-0 rounded-[1.4rem] bg-stone-950 px-4 py-3 shadow-[0_14px_34px_rgba(28,25,23,0.18)]"
              >
                <img
                  src={logoImage}
                  alt="Nexus Clinic logo"
                  className="h-auto w-full object-contain"
                />
              </MotionDiv>
              <div className="min-w-0">
                <p className="text-[0.65rem] uppercase tracking-[0.3em] text-stone-500 sm:text-xs">
                  {branding.city}
                </p>
                <p className="mt-1 hidden text-sm font-medium text-stone-700 lg:block">
                  {branding.tagline}
                </p>
              </div>
            </Link>

            <div className="hidden items-center gap-5 md:flex">
              <nav className="flex items-center gap-2 rounded-full border border-stone-200/70 bg-white/70 p-1.5 shadow-sm">
                {navItems.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    className={navLinkClassName}
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.label}
                  </NavLink>
                ))}
              </nav>
              <Button
                href="#consultation"
                showIcon={false}
                className="bg-stone-950 text-white shadow-[0_18px_45px_rgba(28,25,23,0.16)] hover:-translate-y-0.5 hover:bg-stone-800"
              >
                Book Consultation
              </Button>
            </div>

            <button
              type="button"
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((current) => !current)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-stone-200 bg-white text-stone-900 shadow-sm transition hover:border-stone-300 md:hidden"
            >
              <div className="space-y-1.5">
                <span
                  className={`block h-0.5 w-5 bg-current transition ${
                    menuOpen ? 'translate-y-2 rotate-45' : ''
                  }`}
                />
                <span className={`block h-0.5 w-5 bg-current transition ${menuOpen ? 'opacity-0' : ''}`} />
                <span
                  className={`block h-0.5 w-5 bg-current transition ${
                    menuOpen ? '-translate-y-2 -rotate-45' : ''
                  }`}
                />
              </div>
            </button>
          </Container>

          <FramerMotion.AnimatePresence>
            {menuOpen ? (
              <MotionDiv
                initial={{ opacity: 0, height: 0, y: -8 }}
                animate={{ opacity: 1, height: 'auto', y: 0 }}
                exit={{ opacity: 0, height: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden md:hidden"
              >
                <div className="border-t border-stone-200/70 pb-4 pt-4">
                  <nav className="grid gap-2">
                    {navItems.map((item) => (
                      <NavLink
                        key={item.to}
                        to={item.to}
                        className={navLinkClassName}
                        onClick={() => setMenuOpen(false)}
                      >
                        {item.label}
                      </NavLink>
                    ))}
                  </nav>
                  <Button
                    href="#consultation"
                    showIcon={false}
                    className="mt-4 w-full bg-stone-950 text-white shadow-[0_18px_45px_rgba(28,25,23,0.16)] hover:bg-stone-800"
                  >
                    Book Consultation
                  </Button>
                </div>
              </MotionDiv>
            ) : null}
          </FramerMotion.AnimatePresence>
        </MotionDiv>
      </div>

      {children}

      <footer className="border-t border-stone-200/80 bg-white/70 py-10">
        <Container className="flex flex-col gap-4 text-sm text-stone-600 md:flex-row md:items-center md:justify-between">
          <p>Nexus Clinic, Kuala Lumpur, Malaysia</p>
          <div className="flex flex-wrap gap-4">
            <Link to="/services/botox" className="transition hover:text-stone-950">
              Botox Clinic Kuala Lumpur
            </Link>
            <Link to="/services/weight-loss" className="transition hover:text-stone-950">
              Weight Loss Clinic Kuala Lumpur
            </Link>
            <Link to="/services/skin-treatment" className="transition hover:text-stone-950">
              Skin Treatment Kuala Lumpur
            </Link>
            <Link to="/services/hair-restoration" className="transition hover:text-stone-950">
              Hair Restoration Kuala Lumpur
            </Link>
          </div>
        </Container>
      </footer>
    </div>
  )
}

export default PageShell
