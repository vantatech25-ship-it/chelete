import { useEffect, useMemo, useState } from 'react'
import './App.css'
import {
  ANNUAL_REPORTS,
  BRAND,
  BRAND_SHORT,
  BRAND_TAGLINE,
  CLIENT_STORIES,
  COMPANY_LEGAL,
  CONTACT_PHONE_CEO,
  FAQS,
  FOUNDER_NAME,
  FOUNDER_ROLE,
  HOLISTIC_PILLARS,
  IMPACT_STATS,
  LANDING_PILLARS,
  MISSION_STATEMENT,
  PARTNERS,
  TEAM,
  TIMELINE,
  WEBSITE_URL,
  type Loan,
  type LoanStatus,
  type Page,
  SEED_LOANS,
  SEED_PAYMENTS,
  SEED_USERS,
  type User,
  fmtCurrency,
} from './data'
import {
  INTEREST_DAY_30_PCT,
  INTEREST_SAME_DAY_PCT,
  INTEREST_WITHIN_7_DAYS_PCT,
  LENDING_INTEREST_TERMS_FULL,
  LENDING_INTEREST_TERMS_SHORT,
  PRO_RATA_END_DAY,
  PRO_RATA_START_DAY,
  interestAmountRand,
  totalInterestPercentOfPrincipal,
  totalRepaymentRand,
} from './loanInterest'
import {
  SITE_IMAGES,
  SITE_IMAGES_HOLISTIC,
  SITE_IMAGES_LEARN,
  SITE_IMAGES_PILLARS,
  SITE_IMAGES_PRODUCTS,
  SITE_IMAGES_TEAM,
} from './siteImages'

/* ------------------------------------------------------------------ Constants */
const LOGO_URL =
  'https://chelete.co.za/wp-content/uploads/2019/09/cropped-chelete-logo-art-square-bw-300dpi-192x192.png'

const PAGE_TITLES: Record<Page, string> = {
  landing: 'Home',
  about: 'About',
  'our-story': 'Our Story',
  'our-approach': 'Our Approach',
  'client-stories': 'Client Stories',
  team: 'Our Team',
  partnerships: 'Partnerships',
  'annual-reports': 'Annual Reports',
  'join-us': 'Join Us',
  services: 'Loan Products',
  contact: 'Contact',
  login: 'Sign In',
  signup: 'Register',
  dashboard: 'Dashboard',
  apply: 'Apply',
  'my-loans': 'My Loans',
  repayment: 'Repayments',
  profile: 'Profile',
  'admin-dashboard': 'Admin Overview',
  'admin-loans': 'Applications',
  'admin-users': 'Clients',
  'not-found': 'Not Found',
}

const PUBLIC_PAGES: Page[] = [
  'landing',
  'about',
  'our-story',
  'our-approach',
  'client-stories',
  'team',
  'partnerships',
  'annual-reports',
  'services',
  'join-us',
  'contact',
]

/* ------------------------------------------------------------------ Helpers */
function statusClass(s: LoanStatus): string {
  const m: Record<LoanStatus, string> = {
    pending: 'badge-info',
    approved: 'badge-success',
    disbursed: 'badge-success',
    active: 'badge-success',
    overdue: 'badge-danger',
    repaid: 'badge-neutral',
    rejected: 'badge-danger',
  }
  return m[s] ?? 'badge-neutral'
}

/* ------------------------------------------------------------------ App */
export default function App() {
  const [page, setPage] = useState<Page>('landing')
  const [userId, setUserId] = useState<string | null>(null)
  const [users, setUsers] = useState<User[]>(() => [...SEED_USERS])
  const [loans, setLoans] = useState<Loan[]>(() => [...SEED_LOANS])

  const user = useMemo(() => users.find((u) => u.id === userId) ?? null, [users, userId])

  useEffect(() => {
    const t = PAGE_TITLES[page] ?? ''
    document.title = page === 'landing' ? `${BRAND} — ${BRAND_TAGLINE}` : `${t} · ${BRAND}`
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [page])

  function login(u: User) {
    setUserId(u.id)
    setPage(u.role === 'admin' ? 'admin-dashboard' : 'dashboard')
  }

  function logout() {
    setUserId(null)
    setPage('landing')
  }

  function updateLoan(id: string, status: LoanStatus) {
    setLoans((prev) => prev.map((l) => (l.id === id ? { ...l, status } : l)))
  }

  const isKnownPage = (p: Page): boolean => Object.prototype.hasOwnProperty.call(PAGE_TITLES, p)

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to main content
      </a>
      <Nav
        page={page}
        user={user}
        onNav={setPage}
        onLogout={logout}
        onHome={() => setPage(user ? (user.role === 'admin' ? 'admin-dashboard' : 'dashboard') : 'landing')}
      />
      <main id="main">
        {page === 'landing' && <Landing onNav={setPage} />}
        {page === 'about' && <AboutPage onNav={setPage} />}
        {page === 'our-story' && <OurStoryPage onNav={setPage} />}
        {page === 'our-approach' && <OurApproachPage onNav={setPage} />}
        {page === 'client-stories' && <ClientStoriesPage onNav={setPage} />}
        {page === 'team' && <TeamPage onNav={setPage} />}
        {page === 'partnerships' && <PartnershipsPage onNav={setPage} />}
        {page === 'annual-reports' && <AnnualReportsPage onNav={setPage} />}
        {page === 'join-us' && <JoinUsPage onNav={setPage} />}
        {page === 'services' && <ServicesPage onNav={setPage} />}
        {page === 'contact' && <ContactPage />}
        {page === 'login' && <Login users={users} onNav={setPage} onLogin={login} />}
        {page === 'signup' && (
          <Signup
            onNav={setPage}
            onSignup={(u) => {
              setUsers((prev) => [...prev, u])
              login(u)
            }}
          />
        )}
        {user && user.role === 'borrower' && page === 'dashboard' && (
          <BorrowerDashboard user={user} loans={loans} onNav={setPage} />
        )}
        {user && user.role === 'borrower' && page === 'apply' && <LoanApply onDone={() => setPage('my-loans')} />}
        {user && user.role === 'borrower' && page === 'my-loans' && <MyLoans user={user} loans={loans} />}
        {user && user.role === 'borrower' && page === 'repayment' && (
          <Repayment user={user} loans={loans} payments={SEED_PAYMENTS} />
        )}
        {user && page === 'profile' && <Profile user={user} />}
        {user && user.role === 'admin' && page === 'admin-dashboard' && <AdminDash loans={loans} users={users} />}
        {user && user.role === 'admin' && page === 'admin-loans' && (
          <AdminLoans loans={loans} onUpdateLoan={updateLoan} />
        )}
        {user && user.role === 'admin' && page === 'admin-users' && <AdminUsers users={users} loans={loans} />}
        {!isKnownPage(page) && <NotFound onNav={setPage} />}
      </main>
      {PUBLIC_PAGES.includes(page) && <Footer onNav={setPage} />}
    </>
  )
}

/* ------------------------------------------------------------------ Nav */
function Nav({
  page,
  user,
  onNav,
  onLogout,
  onHome,
}: {
  page: Page
  user: User | null
  onNav: (p: Page) => void
  onLogout: () => void
  onHome: () => void
}) {
  const [open, setOpen] = useState(false)

  function go(p: Page) {
    setOpen(false)
    onNav(p)
  }

  return (
    <nav className="nav" aria-label="Main">
      <div
        className="brand"
        onClick={() => {
          setOpen(false)
          onHome()
        }}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            setOpen(false)
            onHome()
          }
        }}
      >
        <img className="logo-img" src={LOGO_URL} width={40} height={40} alt="" />
        <span>{BRAND_SHORT}</span>
      </div>
      <span className="tagline hide-sm">{BRAND_TAGLINE}</span>
      <div className="nav-spacer" />
      <button
        type="button"
        className="nav-menu-btn"
        aria-label="Toggle navigation menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <span />
      </button>

      <div className={`nav-pills ${open ? 'nav-open' : ''}`}>
        {user ? (
          <>
            {user.role === 'borrower' && (
              <>
                <button type="button" className={`pill ${page === 'dashboard' ? 'on' : ''}`} onClick={() => go('dashboard')}>
                  Dashboard
                </button>
                <button type="button" className={`pill ${page === 'apply' ? 'on' : ''}`} onClick={() => go('apply')}>
                  Apply
                </button>
                <button type="button" className={`pill ${page === 'my-loans' ? 'on' : ''}`} onClick={() => go('my-loans')}>
                  My Loans
                </button>
                <button type="button" className={`pill ${page === 'repayment' ? 'on' : ''}`} onClick={() => go('repayment')}>
                  Repayments
                </button>
                <button type="button" className={`pill ${page === 'contact' ? 'on' : ''}`} onClick={() => go('contact')}>
                  Contact
                </button>
              </>
            )}
            {user.role === 'admin' && (
              <>
                <button type="button" className={`pill ${page === 'admin-dashboard' ? 'on' : ''}`} onClick={() => go('admin-dashboard')}>
                  Overview
                </button>
                <button type="button" className={`pill ${page === 'admin-loans' ? 'on' : ''}`} onClick={() => go('admin-loans')}>
                  Applications
                </button>
                <button type="button" className={`pill ${page === 'admin-users' ? 'on' : ''}`} onClick={() => go('admin-users')}>
                  Clients
                </button>
              </>
            )}
            <button type="button" className={`pill ${page === 'profile' ? 'on' : ''}`} onClick={() => go('profile')}>
              {user.name.split(' ')[0]}
            </button>
            <button type="button" className="btn btn-ghost btn-sm" onClick={onLogout}>
              Sign Out
            </button>
          </>
        ) : (
          <>
            <button type="button" className={`pill ${page === 'landing' ? 'on' : ''}`} onClick={() => go('landing')}>
              Home
            </button>
            <button type="button" className={`pill ${page === 'about' ? 'on' : ''}`} onClick={() => go('about')}>
              About
            </button>
            <button type="button" className={`pill ${page === 'services' ? 'on' : ''}`} onClick={() => go('services')}>
              Loan Products
            </button>
            <button type="button" className={`pill ${page === 'client-stories' ? 'on' : ''}`} onClick={() => go('client-stories')}>
              Client Stories
            </button>
            <button type="button" className={`pill ${page === 'team' ? 'on' : ''}`} onClick={() => go('team')}>
              Team
            </button>
            <button type="button" className={`pill ${page === 'join-us' ? 'on' : ''}`} onClick={() => go('join-us')}>
              Join Us
            </button>
            <button type="button" className={`pill ${page === 'contact' ? 'on' : ''}`} onClick={() => go('contact')}>
              Contact
            </button>
            <button type="button" className="btn btn-sm" onClick={() => go('login')}>
              Sign in
            </button>
            <button type="button" className="btn btn-primary btn-sm" onClick={() => go('signup')}>
              Register
            </button>
          </>
        )}
      </div>
    </nav>
  )
}

/* ------------------------------------------------------------------ Re-usable sections */
function HeroArt() {
  return (
    <div className="hero-art">
      <img
        className="hero-art-img"
        src={SITE_IMAGES.hero}
        alt="A South African father at work, supporting his family through a Chelete microloan"
        width={720}
        height={576}
        loading="eager"
        decoding="async"
      />
    </div>
  )
}

function DashboardStrip() {
  return (
    <div className="strip strip-photo">
      <img src={SITE_IMAGES.strip} alt="" width={1280} height={144} loading="lazy" decoding="async" />
    </div>
  )
}

function AuthArt() {
  return (
    <div className="auth-art">
      <img
        className="auth-art-img"
        src={SITE_IMAGES.auth}
        alt=""
        width={720}
        height={540}
        loading="lazy"
        decoding="async"
      />
      <p style={{ margin: '14px 0 0', fontSize: 13, color: 'var(--text-muted)' }}>
        Secure access to your borrower portal — apply, track loans, and pay instalments.
      </p>
    </div>
  )
}

function ImpactStrip() {
  return (
    <section className="impact-section" aria-labelledby="impact-heading">
      <div className="wrap">
        <h2 id="impact-heading" className="sr-only" style={{ position: 'absolute', left: -9999 }}>
          Our impact
        </h2>
        <div className="impact-stats">
          {IMPACT_STATS.map((s) => (
            <div key={s.label} className="impact-stat">
              <div className="impact-val">{s.value}</div>
              <div className="impact-lab">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function HolisticApproach() {
  const images = SITE_IMAGES_HOLISTIC
  return (
    <section className="section-soft" aria-labelledby="holistic-heading">
      <div className="wrap">
        <div className="holistic-intro">
          <div className="kicker">But lending is not all we do</div>
          <h2 id="holistic-heading" className="h2">
            Poverty is complex. Our clients need holistic solutions.
          </h2>
          <p className="lede">
            We take more than a credit-only approach, developing the capabilities of our clients and reducing their
            household&apos;s vulnerability to shocks.
          </p>
        </div>
        <div className="holistic-grid">
          {HOLISTIC_PILLARS.map((p, i) => (
            <div key={p.title} className="holistic-item">
              <img
                src={images[i % images.length]}
                alt=""
                width={520}
                height={260}
                loading="lazy"
                decoding="async"
                style={{ width: '100%', height: 200, objectFit: 'cover', borderRadius: 6, marginBottom: 18 }}
              />
              <h3 className="h3">{p.title}</h3>
              <p className="muted" style={{ margin: 0 }}>
                {p.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function FounderBlock({ onNav }: { onNav: (p: Page) => void }) {
  return (
    <section className="section">
      <div className="wrap">
        <div className="founder-card">
          <div>
            <div className="kicker">Meet our CEO &amp; Director</div>
            <h2 className="h2">{FOUNDER_NAME}</h2>
            <p className="muted" style={{ fontWeight: 600, color: 'var(--text-heading)', marginBottom: 4 }}>
              {FOUNDER_ROLE}
            </p>
            <blockquote className="quote">
              We built Chelete for the men in our country who carry families on their shoulders — they deserve honest
              credit, clear paperwork, and a team that picks up the phone when money gets tight.
            </blockquote>
            <div className="row-btns">
              <button type="button" className="btn" onClick={() => onNav('team')}>
                View our team
              </button>
              <button type="button" className="btn btn-ghost" onClick={() => onNav('our-story')}>
                Our story
              </button>
            </div>
          </div>
          <div className="founder-photo">
            <img
              src={SITE_IMAGES.founder}
              alt={`Portrait of ${FOUNDER_NAME}, ${FOUNDER_ROLE}`}
              width={680}
              height={373}
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

function MovementCTA({ onNav }: { onNav: (p: Page) => void }) {
  return (
    <section className="movement-cta" aria-labelledby="movement-heading">
      <div className="wrap">
        <div className="movement-inner">
          <div>
            <div className="kicker" style={{ color: '#f5c6c0' }}>
              Join our movement
            </div>
            <h2 id="movement-heading" className="h2">
              We&apos;re building a world where every man can provide for his family.
            </h2>
            <p>
              Whether you&apos;re an individual or representing an organisation, we would love to hear from you.
              Apply for a loan, partner with us, donate, or join our team.
            </p>
          </div>
          <div className="movement-btns">
            <button type="button" className="btn btn-primary" onClick={() => onNav('join-us')}>
              Donate
            </button>
            <button type="button" className="btn btn-on-dark" onClick={() => onNav('partnerships')}>
              Partner with us
            </button>
            <button type="button" className="btn btn-on-dark" onClick={() => onNav('join-us')}>
              Join our team
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ Footer */
function Footer({ onNav }: { onNav: (p: Page) => void }) {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
            <img className="logo-img" src={LOGO_URL} width={44} height={44} alt="" />
            <strong style={{ color: 'var(--text-on-dark)', fontFamily: 'Lora, serif', fontSize: '1.1rem' }}>
              {BRAND}
            </strong>
          </div>
          <p style={{ fontSize: 13, lineHeight: 1.7, marginBottom: 12 }}>{BRAND_TAGLINE}</p>
        </div>

        <div>
          <h4>Explore</h4>
          <div className="footer-links">
            <a onClick={() => onNav('about')}>About</a>
            <a onClick={() => onNav('our-story')}>Our Story</a>
            <a onClick={() => onNav('our-approach')}>Our Approach</a>
            <a onClick={() => onNav('team')}>Our Team</a>
            <a onClick={() => onNav('annual-reports')}>Annual Reports</a>
          </div>
        </div>

        <div>
          <h4>What we do</h4>
          <div className="footer-links">
            <a onClick={() => onNav('services')}>Loan Products</a>
            <a onClick={() => onNav('client-stories')}>Client Stories</a>
            <a onClick={() => onNav('partnerships')}>Partnerships</a>
            <a onClick={() => onNav('join-us')}>Donate</a>
            <a onClick={() => onNav('login')}>Borrower portal</a>
          </div>
        </div>

        <div>
          <h4>Get in touch</h4>
          <div className="footer-links">
            <span style={{ display: 'block', marginBottom: 8, fontSize: 13, color: 'var(--text-on-dark-muted)' }}>
              {FOUNDER_NAME}
              <br />
              {FOUNDER_ROLE}
            </span>
            <a href={`tel:+27${CONTACT_PHONE_CEO.replace(/\D/g, '').slice(1)}`}>{CONTACT_PHONE_CEO}</a>
            <a onClick={() => onNav('contact')}>Send a message</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p style={{ margin: 0 }}>{COMPANY_LEGAL}</p>
        <div className="footer-bottom-row">
          <span>
            © {new Date().getFullYear()} {BRAND}. All rights reserved.
          </span>
          <span>
            <a href={WEBSITE_URL} target="_blank" rel="noreferrer">
              {WEBSITE_URL.replace('https://', '')}
            </a>
          </span>
        </div>
      </div>
    </footer>
  )
}

/* ------------------------------------------------------------------ Landing */
function Landing({ onNav }: { onNav: (p: Page) => void }) {
  const learnMore = [
    {
      label: 'Learn more about Chelete',
      target: 'about' as Page,
      image: SITE_IMAGES_LEARN[0],
    },
    {
      label: 'Meet the men who inspire us',
      target: 'client-stories' as Page,
      image: SITE_IMAGES_LEARN[1],
    },
    {
      label: 'Learn about the FATHERS Programme',
      target: 'partnerships' as Page,
      image: SITE_IMAGES_LEARN[2],
    },
  ]

  return (
    <div>
      <section className="hero hero-sef" aria-labelledby="hero-heading">
        <div className="wrap">
          <div className="hero-grid">
            <div>
              <h1 id="hero-heading" className="hero-display">
                Imagine a world <em>free</em> of poverty
              </h1>
              <div className="hero-sub">Where every man has the chance to provide for his family</div>
              <div className="hero-vision">That&apos;s our vision.</div>
              <p className="lede" style={{ marginTop: 8 }}>
                Each Chelete microloan removes one of the barriers standing between a South African man and the
                chance to change his family&apos;s life. A little credit goes a long way.
              </p>
              <div className="row-btns">
                <button type="button" className="btn btn-primary" onClick={() => onNav('signup')}>
                  Apply for a loan
                </button>
                <button type="button" className="btn" onClick={() => onNav('services')}>
                  Loan products
                </button>
                <button type="button" className="btn btn-ghost" onClick={() => onNav('about')}>
                  Learn more about Chelete →
                </button>
              </div>
            </div>
            <HeroArt />
          </div>

          <div className="hero-contact-row" aria-label="Reach our CEO">
            <div className="hero-contact-card">
              <div className="hero-contact-label">{FOUNDER_NAME}</div>
              <div className="hero-contact-label" style={{ fontWeight: 400, opacity: 0.9, marginTop: 4 }}>
                {FOUNDER_ROLE}
              </div>
              <a
                className="hero-contact-val"
                href={`tel:+27${CONTACT_PHONE_CEO.replace(/\D/g, '').slice(1)}`}
              >
                {CONTACT_PHONE_CEO}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section-sm" aria-label="Learn more">
        <div className="wrap">
          <div className="learn-grid">
            {learnMore.map((l) => (
              <button
                key={l.label}
                type="button"
                className="learn-card"
                onClick={() => onNav(l.target)}
                aria-label={l.label}
              >
                <span className="learn-img">
                  <img src={l.image} alt="" width={520} height={360} loading="lazy" decoding="async" />
                </span>
                <span className="learn-body">
                  <span className="learn-arrow" aria-hidden>
                    →
                  </span>
                  <span className="learn-label">{l.label}</span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <ImpactStrip />

      <HolisticApproach />

      <section className="section">
        <div className="wrap">
          <div className="holistic-intro">
            <div className="kicker">Our approach</div>
            <h2 className="h2">Borrow responsibly. Repay with confidence.</h2>
            <p className="lede">
              Microlending works when terms are clear. We disclose how interest changes with repayment speed, run
              affordability checks, and treat every customer fairly — because trust is repaid in instalments.
            </p>
          </div>
          <div className="grid-3">
            {LANDING_PILLARS.map((p, i) => (
              <div key={p.title} className="card pillar-card">
                <div className="pillar-thumb">
                  <img
                    src={SITE_IMAGES_PILLARS[i % SITE_IMAGES_PILLARS.length]}
                    alt=""
                    width={520}
                    height={260}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="pillar-body">
                  <h3 className="h3">{p.title}</h3>
                  <p className="muted" style={{ margin: 0 }}>
                    {p.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-soft" aria-labelledby="impact-quote">
        <div className="wrap">
          <div style={{ maxWidth: 880 }}>
            <div className="kicker">Relentless focus on social impact</div>
            <h2 id="impact-quote" className="h2">
              Staying true to our vision means measuring whether families move up — not only whether loans are
              repaid.
            </h2>
            <p className="lede">
              See what other organisations say about Chelete&apos;s methodology, portfolio quality, and client
              outcomes in our annual reports.
            </p>
            <div className="row-btns">
              <button type="button" className="btn" onClick={() => onNav('annual-reports')}>
                View annual reports
              </button>
              <button type="button" className="btn btn-ghost" onClick={() => onNav('our-approach')}>
                Our approach →
              </button>
            </div>
          </div>
        </div>
      </section>

      <FounderBlock onNav={onNav} />

      <MovementCTA onNav={onNav} />
    </div>
  )
}

/* ------------------------------------------------------------------ About */
function AboutPage({ onNav }: { onNav: (p: Page) => void }) {
  return (
    <div>
      <section className="page-hero">
        <div className="wrap">
          <div className="kicker">About Chelete</div>
          <h1 className="h1">
            We believe every man deserves the chance to provide for his family
          </h1>
          <p className="lede">{MISSION_STATEMENT}</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="grid-2" style={{ alignItems: 'center', gap: 48 }}>
            <div>
              <h2 className="h2">Who we are</h2>
              <p>
                Chelete was founded in 2019 by Ngcebo Lindokuhle Zungu and Sibusiso Ndlovu, beginning with two small loans and
                one big vision: a South Africa where no father is forced to watch his family go without because banks
                will not lend to him.
              </p>
              <p>
                Our beginnings took root in Alexandra and Tembisa, townships where formal credit is scarcest and
                household responsibility runs heaviest. While our presence there is still strong, our reach has
                expanded. We now serve over 62,000 households across Gauteng, Mpumalanga and Limpopo — and 97% of our
                loans go to men supporting families.
              </p>
              <p>
                Developing an enterprise, or simply staying on top of school fees and medical bills, is a path out of
                poverty. For our clients, the biggest barrier isn&apos;t motivation, drive, or skill — it&apos;s
                capital. By removing that barrier, we connect men to the resources they need to improve their
                families&apos; lives.
              </p>
              <p>
                We use a modified version of the tried-and-true group-lending methodology developed by Grameen Bank.
                Applicants form small groups, back each other&apos;s repayments, and graduate into individual credit.
                We take no collateral beyond that mutual commitment.
              </p>
            </div>
            <div>
              <img
                src={SITE_IMAGES.card}
                alt=""
                width={600}
                height={450}
                loading="lazy"
                decoding="async"
                style={{ width: '100%', borderRadius: 6, border: '1px solid var(--stroke)' }}
              />
            </div>
          </div>
        </div>
      </section>

      <HolisticApproach />

      <section className="section">
        <div className="wrap">
          <h2 className="h2">Frequently asked</h2>
          <div className="faq" style={{ marginTop: 24 }}>
            {FAQS.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <MovementCTA onNav={onNav} />
    </div>
  )
}

/* ------------------------------------------------------------------ Our Story */
function OurStoryPage({ onNav }: { onNav: (p: Page) => void }) {
  return (
    <div>
      <section className="page-hero">
        <div className="wrap">
          <div className="kicker">History</div>
          <h1 className="h1">Our story</h1>
          <p className="lede">
            From two small loans in a Johannesburg township to tens of thousands of households across three provinces
            — here are the milestones that shaped Chelete.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap-narrow">
          <div className="timeline">
            {TIMELINE.map((t) => (
              <div key={t.year + t.title} className="timeline-item">
                <span className="timeline-year">{t.year}</span>
                <h3 className="timeline-title">{t.title}</h3>
                <p className="muted" style={{ margin: 0 }}>
                  {t.body}
                </p>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 40, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-primary" onClick={() => onNav('team')}>
              Meet our team
            </button>
            <button type="button" className="btn" onClick={() => onNav('our-approach')}>
              Read our approach
            </button>
          </div>
        </div>
      </section>

      <MovementCTA onNav={onNav} />
    </div>
  )
}

/* ------------------------------------------------------------------ Our Approach */
function OurApproachPage({ onNav }: { onNav: (p: Page) => void }) {
  const methodology = [
    {
      h: 'Group lending, no collateral',
      t: 'Applicants form groups of five who know and trust each other. The group guarantees every loan — there is no security beyond that commitment. When one member succeeds, the whole group can borrow more.',
    },
    {
      h: 'Affordability first',
      t: 'Every application is assessed against income, household expenses, and other credit. The National Credit Act sets the rules; we apply them with judgement, not a box-ticking formula.',
    },
    {
      h: 'Clear interest tiers',
      t: `Interest is expressed as a percentage of the principal, driven only by how soon you repay in full: ${INTEREST_SAME_DAY_PCT}% same day, ${INTEREST_WITHIN_7_DAYS_PCT}% within seven days, pro-rata thereafter up to ${INTEREST_DAY_30_PCT}% for longer terms. No compounding, no hidden fees.`,
    },
    {
      h: 'Monitoring social impact',
      t: 'Using the Poverty Probability Index (PPI) and participatory household ranking, we track whether the families we lend to actually move up over time — not just whether they repay.',
    },
  ]

  return (
    <div>
      <section className="page-hero">
        <div className="wrap">
          <div className="kicker">Methodology</div>
          <h1 className="h1">Our approach</h1>
          <p className="lede">
            Poverty is not a one-dimensional issue — it requires a holistic approach. Here is how we lend, train, and
            measure impact.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="grid-2">
            {methodology.map((m) => (
              <div key={m.h} className="card">
                <div className="card-b">
                  <h3 className="h3">{m.h}</h3>
                  <p className="muted" style={{ margin: 0 }}>
                    {m.t}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <HolisticApproach />

      <MovementCTA onNav={onNav} />
    </div>
  )
}

/* ------------------------------------------------------------------ Client Stories */
function ClientStoriesPage({ onNav }: { onNav: (p: Page) => void }) {
  return (
    <div>
      <section className="page-hero">
        <div className="wrap">
          <div className="kicker">Client stories</div>
          <h1 className="h1">Meet the men who inspire us</h1>
          <p className="lede">
            Every number in our impact report is a father, a son, a brother — someone whose plan to provide for the
            people they love became possible with the right credit at the right time.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="grid-3">
            {CLIENT_STORIES.map((s) => (
              <article key={s.name} className="story-card">
                <p className="story-quote">&ldquo;{s.quote}&rdquo;</p>
                <div className="story-meta">
                  <div className="story-name">{s.name}</div>
                  <div className="story-loc">{s.location}</div>
                  <span className="story-loan">
                    {s.loan} · {s.purpose}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <MovementCTA onNav={onNav} />
    </div>
  )
}

/* ------------------------------------------------------------------ Team */
function TeamPage({ onNav }: { onNav: (p: Page) => void }) {
  const images = SITE_IMAGES_TEAM
  return (
    <div>
      <section className="page-hero">
        <div className="wrap">
          <div className="kicker">People</div>
          <h1 className="h1">Our team</h1>
          <p className="lede">
            A dedicated microlending team — credit, compliance, client support, and training — working from our
            Sandton head office and regional branches.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="team-banner-wrap">
            <img src={SITE_IMAGES.teamBanner} alt="" width={1200} height={300} loading="lazy" decoding="async" />
          </div>
          <div className="grid-3">
            {TEAM.map((m, i) => (
              <div key={m.name} className="team-card">
                <div className="team-photo-wrap">
                  <img src={images[i % images.length]} alt="" width={480} height={360} loading="lazy" decoding="async" />
                </div>
                <div className="team-body">
                  <div className="avatar avatar-sm" aria-hidden style={{ marginBottom: 14 }}>
                    {m.initials}
                  </div>
                  <h3 className="h3" style={{ marginBottom: 4 }}>
                    {m.name}
                  </h3>
                  <p style={{ fontSize: 13, color: 'var(--accent)', fontWeight: 700, margin: '0 0 10px', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                    {m.role}
                  </p>
                  <p className="muted" style={{ fontSize: 14, margin: 0 }}>
                    {m.note}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <p style={{ marginTop: 32 }}>
            <button type="button" className="btn btn-primary" onClick={() => onNav('contact')}>
              Contact the office
            </button>
          </p>
        </div>
      </section>

      <MovementCTA onNav={onNav} />
    </div>
  )
}

/* ------------------------------------------------------------------ Partnerships */
function PartnershipsPage({ onNav }: { onNav: (p: Page) => void }) {
  return (
    <div>
      <section className="page-hero">
        <div className="wrap">
          <div className="kicker">Partnerships</div>
          <h1 className="h1">Working together to break poverty</h1>
          <p className="lede">
            We partner with regulators, NPOs, donors, and enterprise-development agencies to extend what credit alone
            can do. Here are the organisations alongside us.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="grid-3">
            {PARTNERS.map((p) => (
              <div key={p.name} className="partner-card">
                <span className="partner-kind">{p.kind}</span>
                <h3 className="h3" style={{ margin: '4px 0 6px' }}>
                  {p.name}
                </h3>
                <p className="muted" style={{ margin: 0 }}>
                  {p.body}
                </p>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 36, padding: 28, background: 'var(--bg-soft)', borderRadius: 6, border: '1px solid var(--stroke)' }}>
            <h3 className="h3">Become a partner</h3>
            <p className="muted">
              If your organisation works in enterprise development, financial education, or household welfare in South
              Africa — we want to talk. Reach out to our partnerships team.
            </p>
            <button type="button" className="btn btn-primary" onClick={() => onNav('contact')}>
              Contact partnerships
            </button>
          </div>
        </div>
      </section>

      <MovementCTA onNav={onNav} />
    </div>
  )
}

/* ------------------------------------------------------------------ Annual Reports */
function AnnualReportsPage({ onNav }: { onNav: (p: Page) => void }) {
  return (
    <div>
      <section className="page-hero">
        <div className="wrap">
          <div className="kicker">Accountability</div>
          <h1 className="h1">Annual reports &amp; audited financials</h1>
          <p className="lede">
            Every year we publish an integrated report covering our portfolio, operations, governance, and social
            impact. Historic audited annual financial statements are listed below.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="grid-3">
            {ANNUAL_REPORTS.map((r) => (
              <div key={r.year} className="report-card">
                <span className="report-year">{r.year}</span>
                <h3 className="h3" style={{ margin: 0 }}>
                  {r.title}
                </h3>
                <p className="muted" style={{ margin: '4px 0 0' }}>
                  {r.body}
                </p>
                <a
                  className="report-link"
                  href={`${WEBSITE_URL}/reports/${r.year}.pdf`}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => e.preventDefault()}
                  title="Demo link — not a real PDF"
                >
                  Download report (PDF) →
                </a>
              </div>
            ))}
          </div>
          <p className="muted" style={{ marginTop: 24, fontSize: 13 }}>
            This is a demonstration site — report links do not download a real PDF.
          </p>
        </div>
      </section>

      <MovementCTA onNav={onNav} />
    </div>
  )
}

/* ------------------------------------------------------------------ Join Us */
function JoinUsPage({ onNav }: { onNav: (p: Page) => void }) {
  const [donateAmount, setDonateAmount] = useState<number>(500)
  const [submitted, setSubmitted] = useState(false)

  return (
    <div>
      <section className="page-hero">
        <div className="wrap">
          <div className="kicker">Join us</div>
          <h1 className="h1">Join the movement toward a world free of poverty</h1>
          <p className="lede">
            We&apos;re always looking for like-minded people and organisations who share our vision of empowering men
            to provide for their families. Here&apos;s how to get involved.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="join-grid">
            <div className="join-card">
              <div className="kicker" style={{ marginBottom: 0 }}>
                Donate
              </div>
              <h3 className="h3">Fund a family&apos;s next chapter</h3>
              <p className="muted">
                Your donation tops up our hardship bursary — repayments paused for clients hit by retrenchment,
                illness, or bereavement. 100% goes to the pool.
              </p>
              <div style={{ display: 'flex', gap: 8, marginBottom: 8, flexWrap: 'wrap' }}>
                {[250, 500, 1000, 2500].map((a) => (
                  <button
                    key={a}
                    type="button"
                    className={`btn btn-sm ${donateAmount === a ? 'btn-primary' : ''}`}
                    onClick={() => setDonateAmount(a)}
                  >
                    R {a.toLocaleString()}
                  </button>
                ))}
              </div>
              {submitted ? (
                <p className="badge badge-success">Thank you — demo submission received.</p>
              ) : (
                <button type="button" className="btn btn-primary" onClick={() => setSubmitted(true)}>
                  Donate R {donateAmount.toLocaleString()}
                </button>
              )}
            </div>

            <div className="join-card">
              <div className="kicker" style={{ marginBottom: 0 }}>
                Partner with us
              </div>
              <h3 className="h3">Extend what credit alone can do</h3>
              <p className="muted">
                Enterprise-development agencies, NPOs, training providers, and corporate CSI teams — reach out to
                co-design programmes that break household poverty.
              </p>
              <button type="button" className="btn" onClick={() => onNav('partnerships')}>
                See partnerships
              </button>
            </div>

            <div className="join-card">
              <div className="kicker" style={{ marginBottom: 0 }}>
                Join our team
              </div>
              <h3 className="h3">Work where your skills change lives</h3>
              <p className="muted">
                We&apos;re a small team that hires carefully — credit analysts, field officers, trainers, and
                operations. Call {FOUNDER_NAME.split(' ')[0]} to ask about open roles.
              </p>
              <a className="btn" href={`tel:+27${CONTACT_PHONE_CEO.replace(/\D/g, '').slice(1)}`}>
                {CONTACT_PHONE_CEO}
              </a>
            </div>
          </div>
        </div>
      </section>

      <MovementCTA onNav={onNav} />
    </div>
  )
}

/* ------------------------------------------------------------------ Services / Loan Products */
function ServicesPage({ onNav }: { onNav: (p: Page) => void }) {
  const productImages = SITE_IMAGES_PRODUCTS
  const items = [
    {
      h: 'Personal microloans',
      t: 'R 1,000 – R 20,000 for emergencies, medical, school fees, or consolidation — repaid over agreed months with fixed instalments.',
    },
    {
      h: 'Family business & stock finance',
      t: 'Short-term capital for stock, equipment, or cash-flow gaps in a family-run enterprise. We review bank statements and trading history.',
    },
    {
      h: 'Same-day & fast track',
      t: 'Where possible we prioritise payouts for repeat customers in good standing — subject to affordability checks and available limits.',
    },
    {
      h: 'Responsible lending',
      t: 'Assessments follow the NCA: income verification, expense checks, and clear pre-agreement statements before you sign.',
    },
  ]
  return (
    <div>
      <section className="page-hero">
        <div className="wrap">
          <div className="kicker">What we lend</div>
          <h1 className="h1">Loan products</h1>
          <p className="lede">
            Chelete focuses on accessible microloans for South Africans who can afford repayments. Amounts, rates, and
            terms are confirmed in your pre-agreement quote — this page outlines our typical product shapes.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="grid-2">
            {items.map((s, i) => (
              <div key={s.h} className="card product-card">
                <div className="product-card-thumb">
                  <img
                    src={productImages[i]}
                    alt=""
                    width={600}
                    height={260}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="card-b">
                  <h3 className="h3">{s.h}</h3>
                  <p className="muted" style={{ margin: 0 }}>
                    {s.t}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 48 }}>
            <h2 className="h2">How our interest works</h2>
            <p className="lede">{LENDING_INTEREST_TERMS_SHORT}</p>
            <details className="terms-details" style={{ marginTop: 20 }}>
              <summary>Full lending interest terms</summary>
              <div style={{ marginTop: 12 }}>
                {LENDING_INTEREST_TERMS_FULL.map((para, i) => (
                  <p key={i} className="muted" style={{ margin: '0 0 10px' }}>
                    {para}
                  </p>
                ))}
              </div>
            </details>
          </div>

          <div style={{ marginTop: 40, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-primary" onClick={() => onNav('signup')}>
              Apply online
            </button>
            <button type="button" className="btn" onClick={() => onNav('contact')}>
              Request a consultation
            </button>
          </div>
        </div>
      </section>

      <MovementCTA onNav={onNav} />
    </div>
  )
}

/* ------------------------------------------------------------------ Contact */
function ContactPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [msg, setMsg] = useState('')
  const [sent, setSent] = useState(false)
  const [err, setErr] = useState('')

  function submit() {
    if (!name || !email || !msg) {
      setErr('Please fill in name, email, and message.')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setErr('Please enter a valid email address.')
      return
    }
    setErr('')
    setSent(true)
  }

  return (
    <div>
      <section className="page-hero">
        <div className="wrap">
          <div className="kicker">Enquiries</div>
          <h1 className="h1">Get in touch</h1>
          <p className="lede">
            For enquiries, reach {FOUNDER_NAME} ({FOUNDER_ROLE}) on the number below, or send a message using the form.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="contact-quick" style={{ marginBottom: 40 }}>
            <div>
              <strong>{FOUNDER_NAME}</strong>
              <div className="muted" style={{ margin: '6px 0 8px' }}>
                {FOUNDER_ROLE}
              </div>
              <a href={`tel:+27${CONTACT_PHONE_CEO.replace(/\D/g, '').slice(1)}`}>{CONTACT_PHONE_CEO}</a>
            </div>
          </div>

          <div className="grid-2" style={{ alignItems: 'start' }}>
            <div>
              <h2 className="h2">Send us a message</h2>
              <p className="muted">
                For loan enquiries, complaints, or partnership interest — complete the form and our team will be in
                touch within one business day.
              </p>
              {sent ? (
                <div className="card" style={{ padding: 24, background: 'var(--bg-soft)' }}>
                  <span className="badge badge-success" style={{ marginBottom: 10 }}>
                    Submitted
                  </span>
                  <h3 className="h3">Thank you, {name.split(' ')[0] || 'there'}.</h3>
                  <p className="muted" style={{ margin: 0 }}>
                    This demo does not deliver real email. On a live deployment your message would be routed to our
                    team.
                  </p>
                </div>
              ) : (
                <>
                  <div className="field">
                    <label>Your name</label>
                    <input value={name} onChange={(e) => setName(e.target.value)} />
                  </div>
                  <div className="field">
                    <label>Email</label>
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                  </div>
                  <div className="field">
                    <label>Message</label>
                    <textarea rows={5} value={msg} onChange={(e) => setMsg(e.target.value)} />
                  </div>
                  {err && <p className="error">{err}</p>}
                  <button type="button" className="btn btn-primary" onClick={submit}>
                    Send message
                  </button>
                </>
              )}
            </div>

            <div>
              <div className="card">
                <div className="card-h">Phone</div>
                <div className="card-b">
                  <p style={{ margin: 0 }}>
                    <strong>{FOUNDER_NAME}</strong>
                    <br />
                    <span className="muted">{FOUNDER_ROLE}</span>
                  </p>
                  <p style={{ marginBottom: 0, marginTop: 16 }}>
                    <a className="btn btn-primary" href={`tel:+27${CONTACT_PHONE_CEO.replace(/\D/g, '').slice(1)}`}>
                      {CONTACT_PHONE_CEO}
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

/* ------------------------------------------------------------------ Not found */
function NotFound({ onNav }: { onNav: (p: Page) => void }) {
  return (
    <div className="notfound">
      <div className="kicker">Error</div>
      <h1 className="h1">404</h1>
      <h2 className="h2">Page not found</h2>
      <p className="muted">The page you requested doesn&apos;t exist or has moved.</p>
      <button type="button" className="btn btn-primary" style={{ marginTop: 16 }} onClick={() => onNav('landing')}>
        Return home
      </button>
    </div>
  )
}

/* ==================================================================
   Borrower / portal pages (functionality preserved from original)
   ================================================================== */

function Login({ users, onNav, onLogin }: { users: User[]; onNav: (p: Page) => void; onLogin: (u: User) => void }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState('')

  function submit() {
    const u = users.find((x) => x.email.toLowerCase() === email.trim().toLowerCase())
    if (!u) {
      setErr('No account found for that email.')
      return
    }
    if (!password) {
      setErr('Enter a password.')
      return
    }
    setErr('')
    onLogin(u)
  }

  return (
    <div className="login-grid">
      <AuthArt />
      <div>
        <div className="kicker">Borrower portal</div>
        <h1 className="h1">Welcome back</h1>
        <p className="muted">Sign in to your {BRAND_SHORT} borrower account (demo).</p>
        <div className="field" style={{ marginTop: 20 }}>
          <label htmlFor="em">Email</label>
          <input id="em" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
        </div>
        <div className="field">
          <label htmlFor="pw">Password</label>
          <input id="pw" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
        {err && <p className="error">{err}</p>}
        <button type="button" className="btn btn-primary" style={{ marginTop: 8 }} onClick={submit}>
          Sign In
        </button>
        <p style={{ marginTop: 24, fontSize: 13, color: 'var(--text-muted)' }}>
          Demo: click a row to pre-fill (any password works).
        </p>
        {users.map((u) => (
          <div
            key={u.id}
            onClick={() => {
              setEmail(u.email)
              setPassword('demo')
            }}
            style={{
              padding: '12px 14px',
              border: '1px solid var(--stroke)',
              borderRadius: 4,
              marginBottom: 8,
              cursor: 'pointer',
              fontSize: 13,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              background: 'var(--bg)',
            }}
          >
            <span>
              {u.name}
              <br />
              <span style={{ color: 'var(--text-muted)' }}>{u.email}</span>
            </span>
            <span className={`badge ${u.role === 'admin' ? 'badge-warn' : 'badge-info'}`}>{u.role}</span>
          </div>
        ))}
        <p style={{ marginTop: 18, fontSize: 14 }}>
          No account? <a onClick={() => onNav('signup')}>Register</a>
        </p>
      </div>
    </div>
  )
}

function Signup({ onNav, onSignup }: { onNav: (p: Page) => void; onSignup: (u: User) => void }) {
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [idNumber, setIdNumber] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [agree, setAgree] = useState(false)
  const [err, setErr] = useState('')

  function submit() {
    if (!firstName || !lastName || !email || !phone || !idNumber || !password) {
      setErr('Please complete all required fields.')
      return
    }
    if (password !== confirm) {
      setErr('Passwords do not match.')
      return
    }
    if (!agree) {
      setErr('Accept the terms to continue.')
      return
    }
    const nu: User = {
      id: `u${Date.now()}`,
      name: `${firstName} ${lastName}`,
      email: email.trim().toLowerCase(),
      role: 'borrower',
      phone,
      idNumber,
      creditScore: 600,
      joinDate: new Date().toISOString().slice(0, 10),
    }
    setErr('')
    onSignup(nu)
  }

  return (
    <div style={{ maxWidth: 520, margin: '48px auto', padding: '0 24px' }}>
      <div className="team-banner-wrap" style={{ marginBottom: 28, aspectRatio: '3 / 1' }}>
        <img src={SITE_IMAGES.auth} alt="" width={900} height={300} loading="lazy" decoding="async" />
      </div>
      <div className="kicker">Register</div>
      <h1 className="h1">Create your account</h1>
      <p className="muted">Register for the borrower portal demo (this is not live onboarding).</p>
      <div className="form-grid-2" style={{ marginTop: 20 }}>
        <div className="field">
          <label>First name *</label>
          <input value={firstName} onChange={(e) => setFirstName(e.target.value)} />
        </div>
        <div className="field">
          <label>Last name *</label>
          <input value={lastName} onChange={(e) => setLastName(e.target.value)} />
        </div>
      </div>
      <div className="field">
        <label>Email *</label>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
      </div>
      <div className="field">
        <label>Phone *</label>
        <input value={phone} onChange={(e) => setPhone(e.target.value)} />
      </div>
      <div className="field">
        <label>SA ID / Passport *</label>
        <input value={idNumber} onChange={(e) => setIdNumber(e.target.value)} />
      </div>
      <div className="form-grid-2">
        <div className="field">
          <label>Password *</label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
        <div className="field">
          <label>Confirm *</label>
          <input type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} />
        </div>
      </div>
      <label style={{ display: 'flex', gap: 8, alignItems: 'center', fontSize: 14, marginBottom: 14 }}>
        <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} /> I agree to the terms of
        this demo portal.
      </label>
      {err && <p className="error">{err}</p>}
      <button type="button" className="btn btn-primary" onClick={submit}>
        Create account
      </button>
      <p style={{ marginTop: 16, fontSize: 14 }}>
        Have an account? <a onClick={() => onNav('login')}>Sign in</a>
      </p>
    </div>
  )
}

function BorrowerDashboard({ user, loans, onNav }: { user: User; loans: Loan[]; onNav: (p: Page) => void }) {
  const mine = loans.filter((l) => l.borrowerId === user.id)
  const active = mine.filter((l) => l.status === 'active' || l.status === 'disbursed')
  const owed = active.reduce((s, l) => s + (l.amount - l.amountPaid), 0)
  const overdue = mine.filter((l) => l.status === 'overdue').length

  return (
    <div className="wrap page-pad">
      <DashboardStrip />
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          flexWrap: 'wrap',
          gap: 16,
        }}
      >
        <div>
          <div className="kicker">Borrower portal</div>
          <h1 className="h1" style={{ marginBottom: 8 }}>
            Welcome, {user.name.split(' ')[0]}
          </h1>
          <p className="muted">{BRAND_TAGLINE}</p>
        </div>
        <button type="button" className="btn btn-primary" onClick={() => onNav('apply')}>
          Apply for a loan
        </button>
      </div>
      <div className="stats">
        <div className="stat">
          <div className="stat-val">{mine.length}</div>
          <div className="stat-lab">Total loans</div>
        </div>
        <div className="stat">
          <div className="stat-val">{active.length}</div>
          <div className="stat-lab">Active</div>
        </div>
        <div className="stat">
          <div className="stat-val">{fmtCurrency(owed)}</div>
          <div className="stat-lab">Outstanding</div>
        </div>
        <div className="stat">
          <div className="stat-val">{overdue}</div>
          <div className="stat-lab">Overdue</div>
        </div>
      </div>
      <h2 className="h2">Active loans</h2>
      {active.length === 0 ? (
        <p className="muted">No active loans.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Purpose</th>
              <th>Balance</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {active.map((l) => (
              <tr key={l.id}>
                <td>{l.id}</td>
                <td>{l.purpose}</td>
                <td>{fmtCurrency(l.amount - l.amountPaid)}</td>
                <td>
                  <span className={`badge ${statusClass(l.status)}`}>{l.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}

function LoanApply({ onDone }: { onDone: () => void }) {
  const [ok, setOk] = useState(false)
  const [amount, setAmount] = useState('')
  const [purpose, setPurpose] = useState('Family business capital')
  const [err, setErr] = useState('')
  const [acceptedTerms, setAcceptedTerms] = useState(false)
  const [scenarioDays, setScenarioDays] = useState(0)

  const principalNum = parseFloat(amount) || 0
  const pct = totalInterestPercentOfPrincipal(scenarioDays)
  const interestDue = interestAmountRand(principalNum, scenarioDays)
  const totalDue = totalRepaymentRand(principalNum, scenarioDays)

  function submit() {
    const n = parseFloat(amount)
    if (!n || n < 1000 || n > 100000) {
      setErr('Amount must be between R 1,000 and R 100,000.')
      return
    }
    if (!acceptedTerms) {
      setErr('Please confirm that you have read and accept the lending interest terms below.')
      return
    }
    setErr('')
    setOk(true)
  }

  if (ok) {
    return (
      <div className="page-pad" style={{ maxWidth: 560, margin: '0 auto', textAlign: 'center', padding: '56px 24px' }}>
        <span className="badge badge-success" style={{ marginBottom: 16 }}>
          Submitted
        </span>
        <h1 className="h1">Application received</h1>
        <p className="muted">Our loans team would contact you within 24 hours on a live deployment.</p>
        <button type="button" className="btn btn-primary" style={{ marginTop: 20 }} onClick={onDone}>
          View my loans
        </button>
      </div>
    )
  }

  const exampleAmounts = [1000, 5000, 10000]
  const exampleDays = [0, 1, 7, 15, 30]

  return (
    <div className="page-pad" style={{ maxWidth: 720, margin: '0 auto', padding: '36px 24px 64px' }}>
      <div className="team-banner-wrap" style={{ marginBottom: 24, aspectRatio: '3 / 1' }}>
        <img src={SITE_IMAGES_PILLARS[2]} alt="" width={600} height={200} loading="lazy" decoding="async" />
      </div>
      <div className="kicker">Loan application</div>
      <h1 className="h1">Apply for a loan</h1>
      <p className="muted" style={{ marginBottom: 28 }}>
        {LENDING_INTEREST_TERMS_SHORT}
      </p>

      <div className="card interest-calc" style={{ marginBottom: 28 }}>
        <div className="card-h">Calculate interest on your amount</div>
        <div className="card-b">
          <p className="muted" style={{ fontSize: 14, marginTop: 0 }}>
            Enter the amount you want to borrow and the number of <strong>calendar days</strong> from the advance
            until you repay in full. Day <strong>0</strong> means the same calendar day as the advance (
            {INTEREST_SAME_DAY_PCT}%); days <strong>1–{PRO_RATA_START_DAY}</strong> are {INTEREST_WITHIN_7_DAYS_PCT}%;
            days <strong>{PRO_RATA_START_DAY + 1}–{PRO_RATA_END_DAY - 1}</strong> rise pro-rata toward{' '}
            {INTEREST_DAY_30_PCT}%; day <strong>{PRO_RATA_END_DAY}</strong> or later is {INTEREST_DAY_30_PCT}%.
          </p>
          <div className="form-grid-2">
            <div className="field">
              <label htmlFor="calc-amt">Principal (ZAR)</label>
              <input
                id="calc-amt"
                type="number"
                min={0}
                step={100}
                value={amount || ''}
                placeholder="e.g. 5000"
                onChange={(e) => setAmount(e.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="calc-days">Days until full repayment (0 = same day)</label>
              <input
                id="calc-days"
                type="number"
                min={0}
                max={90}
                step={1}
                value={scenarioDays}
                onChange={(e) => setScenarioDays(Math.min(90, Math.max(0, parseInt(e.target.value, 10) || 0)))}
              />
            </div>
          </div>
          {principalNum > 0 ? (
            <div className="interest-result" style={{ marginTop: 12 }}>
              <p style={{ margin: '0 0 8px', fontSize: 14 }}>
                <strong>Total interest rate:</strong> {pct.toFixed(2)}% of principal
              </p>
              <p style={{ margin: '0 0 8px', fontSize: 14 }}>
                <strong>Interest amount:</strong> {fmtCurrency(interestDue)}
              </p>
              <p style={{ margin: 0, fontSize: 15, color: 'var(--text-heading)' }}>
                <strong>Total to repay:</strong> {fmtCurrency(totalDue)}
              </p>
            </div>
          ) : (
            <p className="muted" style={{ fontSize: 13, marginBottom: 0 }}>
              Enter a principal above to see interest and total repayment.
            </p>
          )}
        </div>
      </div>

      <div className="card" style={{ marginBottom: 28 }}>
        <div className="card-h">Example costs (interest only)</div>
        <div className="card-b" style={{ padding: 0 }}>
          <div style={{ overflowX: 'auto' }}>
            <table>
              <thead>
                <tr>
                  <th>Principal</th>
                  {exampleDays.map((d) => (
                    <th key={d} title={`${d} days from advance`}>
                      {d === 0 ? 'Same day' : d === 1 ? '1 day' : `${d} days`}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {exampleAmounts.map((p) => (
                  <tr key={p}>
                    <td>{fmtCurrency(p)}</td>
                    {exampleDays.map((d) => (
                      <td key={d} style={{ fontSize: 13 }}>
                        {fmtCurrency(interestAmountRand(p, d))}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="muted" style={{ fontSize: 12, margin: 0, padding: '12px 16px' }}>
            Table shows interest in Rand (not total repayment). Same-day = day 0; &ldquo;30 days&rdquo; uses the{' '}
            {INTEREST_DAY_30_PCT}% tier (on or after day {PRO_RATA_END_DAY}).
          </p>
        </div>
      </div>

      <details className="terms-details" style={{ marginBottom: 24 }}>
        <summary>Full lending interest terms</summary>
        <div style={{ marginTop: 12 }}>
          {LENDING_INTEREST_TERMS_FULL.map((para, i) => (
            <p key={i} className="muted" style={{ fontSize: 14, margin: '0 0 10px' }}>
              {para}
            </p>
          ))}
        </div>
      </details>

      <h2 className="h2" style={{ fontSize: '1.15rem', marginBottom: 12 }}>
        Submit application
      </h2>
      <div className="field">
        <label>Amount (ZAR)</label>
        <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} />
      </div>
      <div className="field">
        <label>Purpose</label>
        <select value={purpose} onChange={(e) => setPurpose(e.target.value)}>
          {[
            'Family business capital',
            "Children's school fees",
            'Household medical expenses',
            'Emergency household fund',
            'Work transport / vehicle repair',
            'Home improvement',
            'Other',
          ].map((x) => (
            <option key={x} value={x}>
              {x}
            </option>
          ))}
        </select>
      </div>
      <label
        className="terms-check"
        style={{
          display: 'flex',
          gap: 10,
          alignItems: 'flex-start',
          marginTop: 12,
          cursor: 'pointer',
          fontSize: 14,
        }}
      >
        <input
          type="checkbox"
          checked={acceptedTerms}
          onChange={(e) => setAcceptedTerms(e.target.checked)}
          style={{ marginTop: 3, width: 'auto' }}
        />
        <span>
          I confirm I have read the interest terms above (including same-day {INTEREST_SAME_DAY_PCT}%, within{' '}
          {PRO_RATA_START_DAY} days {INTEREST_WITHIN_7_DAYS_PCT}%, pro-rata to day {PRO_RATA_END_DAY}, then{' '}
          {INTEREST_DAY_30_PCT}%) and agree they apply to this application.
        </span>
      </label>
      {err && <p className="error">{err}</p>}
      <button type="button" className="btn btn-primary" style={{ marginTop: 20 }} onClick={submit}>
        Submit
      </button>
    </div>
  )
}

function MyLoans({ user, loans }: { user: User; loans: Loan[] }) {
  const mine = loans.filter((l) => l.borrowerId === user.id)
  return (
    <div className="wrap page-pad">
      <div className="kicker">Borrower portal</div>
      <h1 className="h1">My loans</h1>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Purpose</th>
            <th>Amount</th>
            <th>Balance</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {mine.map((l) => (
            <tr key={l.id}>
              <td>{l.id}</td>
              <td>{l.purpose}</td>
              <td>{fmtCurrency(l.amount)}</td>
              <td>{fmtCurrency(Math.max(0, l.amount - l.amountPaid))}</td>
              <td>
                <span className={`badge ${statusClass(l.status)}`}>{l.status}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function Repayment({ user, loans, payments }: { user: User; loans: Loan[]; payments: typeof SEED_PAYMENTS }) {
  const payable = loans.filter((l) => l.borrowerId === user.id && (l.status === 'active' || l.status === 'overdue'))
  const hist = payments.filter((p) => payable.some((l) => l.id === p.loanId))

  return (
    <div className="wrap page-pad">
      <div className="kicker">Borrower portal</div>
      <h1 className="h1">Repayments</h1>
      <p className="muted">Select a loan and amount (demo — no real payment).</p>
      <table>
        <thead>
          <tr>
            <th>Payment ID</th>
            <th>Loan</th>
            <th>Amount</th>
            <th>Date</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {hist.map((p) => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.loanId}</td>
              <td>{fmtCurrency(p.amount)}</td>
              <td>{p.date}</td>
              <td>{p.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function Profile({ user }: { user: User }) {
  return (
    <div className="wrap page-pad" style={{ maxWidth: 720 }}>
      <div className="kicker">Account</div>
      <h1 className="h1">Profile</h1>
      <div className="card" style={{ marginTop: 16 }}>
        <div className="card-h">Account details</div>
        <div className="card-b">
          <p>
            <strong>Name</strong> · {user.name}
          </p>
          <p>
            <strong>Email</strong> · {user.email}
          </p>
          <p>
            <strong>Phone</strong> · {user.phone}
          </p>
          <p>
            <strong>Role</strong> · {user.role}
          </p>
          <p>
            <strong>Credit score</strong> · {user.creditScore}
          </p>
          <p style={{ marginBottom: 0 }}>
            <strong>Joined</strong> · {user.joinDate}
          </p>
        </div>
      </div>
    </div>
  )
}

function AdminDash({ loans, users }: { loans: Loan[]; users: User[] }) {
  const borrowers = users.filter((u) => u.role === 'borrower')
  const pending = loans.filter((l) => l.status === 'pending')
  const port = loans.filter((l) => l.status !== 'rejected').reduce((s, l) => s + l.amount, 0)
  const repaid = loans.filter((l) => l.status === 'repaid').reduce((s, l) => s + l.amountPaid, 0)

  return (
    <div className="wrap page-pad">
      <DashboardStrip />
      <div className="kicker">Admin portal</div>
      <h1 className="h1">Portfolio overview</h1>
      <p className="muted">{BRAND}</p>
      <div className="stats">
        <div className="stat">
          <div className="stat-val">{pending.length}</div>
          <div className="stat-lab">Pending</div>
        </div>
        <div className="stat">
          <div className="stat-val">{borrowers.length}</div>
          <div className="stat-lab">Clients</div>
        </div>
        <div className="stat">
          <div className="stat-val">{fmtCurrency(port)}</div>
          <div className="stat-lab">Portfolio</div>
        </div>
        <div className="stat">
          <div className="stat-val">{fmtCurrency(repaid)}</div>
          <div className="stat-lab">Repaid</div>
        </div>
      </div>
    </div>
  )
}

function AdminLoans({ loans, onUpdateLoan }: { loans: Loan[]; onUpdateLoan: (id: string, s: LoanStatus) => void }) {
  return (
    <div className="wrap page-pad">
      <div className="kicker">Admin portal</div>
      <h1 className="h1">Loan applications</h1>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Borrower</th>
            <th>Amount</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {loans.map((l) => (
            <tr key={l.id}>
              <td>{l.id}</td>
              <td>{l.borrowerName}</td>
              <td>{fmtCurrency(l.amount)}</td>
              <td>
                <span className={`badge ${statusClass(l.status)}`}>{l.status}</span>
              </td>
              <td>
                <div className="admin-tools">
                  {l.status === 'pending' && (
                    <>
                      <button type="button" className="btn btn-primary" onClick={() => onUpdateLoan(l.id, 'approved')}>
                        Approve
                      </button>
                      <button type="button" className="btn btn-ghost" onClick={() => onUpdateLoan(l.id, 'rejected')}>
                        Reject
                      </button>
                    </>
                  )}
                  {l.status === 'approved' && (
                    <button type="button" className="btn" onClick={() => onUpdateLoan(l.id, 'disbursed')}>
                      Disburse
                    </button>
                  )}
                  {l.status === 'disbursed' && (
                    <button type="button" className="btn" onClick={() => onUpdateLoan(l.id, 'active')}>
                      Mark active
                    </button>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function AdminUsers({ users, loans }: { users: User[]; loans: Loan[] }) {
  const borrowers = users.filter((u) => u.role === 'borrower')
  return (
    <div className="wrap page-pad">
      <div className="kicker">Admin portal</div>
      <h1 className="h1">Clients</h1>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Score</th>
            <th>Loans</th>
          </tr>
        </thead>
        <tbody>
          {borrowers.map((u) => (
            <tr key={u.id}>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>{u.creditScore}</td>
              <td>{loans.filter((l) => l.borrowerId === u.id).length}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
