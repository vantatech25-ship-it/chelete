/** Chelete Microlending — short-term loans that empower men to provide for their families (demo app) */

export const BRAND = 'Chelete Microlending'
export const BRAND_SHORT = 'Chelete'
export const BRAND_TAGLINE = 'Credit that empowers men. Strength that builds families.'
export const VISION_HEADLINE = 'Imagine a world where every man can provide for his family'
export const MISSION_STATEMENT =
  'Chelete removes the barriers standing between a South African man and the chance to build a stable livelihood for his family. A little credit, disciplined repayment, and financial coaching — together they go a long way.'
export const COMPANY_LEGAL =
  'Chelete Microlending (Pty) Ltd — NCR application number KYOCUBE CP901. All lending is subject to affordability assessment and the National Credit Act (No. 34 of 2005).'
export const FOUNDER_NAME = 'Ngcebo Lindokuhle Zungu'
export const FOUNDER_ROLE = 'Chief Executive Officer & Director'
/** Public contact (display and tel: links use international +27 form). */
export const CONTACT_PHONE_CEO = '070 626 8669'
export const WEBSITE_URL = 'https://chelete.co.za'
export const ADMIN_EMAIL = 'admin@chelete.co.za'

export type Page =
  | 'landing'
  | 'about'
  | 'our-story'
  | 'our-approach'
  | 'client-stories'
  | 'team'
  | 'partnerships'
  | 'annual-reports'
  | 'join-us'
  | 'services'
  | 'contact'
  | 'login'
  | 'signup'
  | 'dashboard'
  | 'apply'
  | 'my-loans'
  | 'repayment'
  | 'profile'
  | 'admin-dashboard'
  | 'admin-loans'
  | 'admin-users'
  | 'not-found'

export type UserRole = 'borrower' | 'admin'

export interface User {
  id: string
  name: string
  email: string
  role: UserRole
  phone: string
  idNumber: string
  creditScore: number
  joinDate: string
}

export type LoanStatus =
  | 'pending'
  | 'approved'
  | 'disbursed'
  | 'active'
  | 'overdue'
  | 'repaid'
  | 'rejected'

export interface Loan {
  id: string
  borrowerId: string
  borrowerName: string
  amount: number
  purpose: string
  term: number
  interestRate: number
  status: LoanStatus
  appliedDate: string
  disbursedDate?: string
  dueDate?: string
  amountPaid: number
  monthlyPayment: number
}

export interface Payment {
  id: string
  loanId: string
  amount: number
  date: string
  status: 'completed' | 'pending' | 'failed'
}

export const SEED_USERS: User[] = [
  { id: 'u1', name: 'Sipho Dlamini', email: 'sipho@email.com', role: 'borrower', phone: '+27 71 234 5678', idNumber: '8501015009087', creditScore: 720, joinDate: '2024-03-15' },
  { id: 'u2', name: 'Brian Nkosi', email: 'brian@email.com', role: 'borrower', phone: '+27 82 345 6789', idNumber: '8807206009083', creditScore: 640, joinDate: '2024-06-01' },
  { id: 'u3', name: 'Jacob Sithole', email: 'jacob@email.com', role: 'borrower', phone: '+27 63 456 7890', idNumber: '9211230009081', creditScore: 580, joinDate: '2025-01-10' },
  {
    id: 'admin1',
    name: 'Ngcebo Lindokuhle Zungu',
    email: ADMIN_EMAIL,
    role: 'admin',
    phone: '+27 70 626 8669',
    idNumber: '8001015009086',
    creditScore: 800,
    joinDate: '2023-01-01',
  },
]

export const SEED_LOANS: Loan[] = [
  { id: 'CH001', borrowerId: 'u1', borrowerName: 'Sipho Dlamini', amount: 15000, purpose: 'Family business capital', term: 12, interestRate: 18, status: 'active', appliedDate: '2025-09-10', disbursedDate: '2025-09-15', dueDate: '2026-09-15', amountPaid: 8500, monthlyPayment: 1375 },
  { id: 'CH002', borrowerId: 'u1', borrowerName: 'Sipho Dlamini', amount: 5000, purpose: 'Household medical expenses', term: 6, interestRate: 15, status: 'repaid', appliedDate: '2024-12-01', disbursedDate: '2024-12-05', dueDate: '2025-06-05', amountPaid: 5750, monthlyPayment: 958 },
  { id: 'CH003', borrowerId: 'u2', borrowerName: 'Brian Nkosi', amount: 25000, purpose: 'Home improvement', term: 24, interestRate: 21, status: 'pending', appliedDate: '2026-04-10', amountPaid: 0, monthlyPayment: 1281 },
  { id: 'CH004', borrowerId: 'u2', borrowerName: 'Brian Nkosi', amount: 8000, purpose: "Children's school fees", term: 12, interestRate: 12, status: 'disbursed', appliedDate: '2026-03-01', disbursedDate: '2026-03-08', dueDate: '2027-03-08', amountPaid: 0, monthlyPayment: 711 },
  { id: 'CH005', borrowerId: 'u3', borrowerName: 'Jacob Sithole', amount: 12000, purpose: 'Vehicle repair (work transport)', term: 18, interestRate: 20, status: 'overdue', appliedDate: '2025-06-01', disbursedDate: '2025-06-10', dueDate: '2026-12-10', amountPaid: 3200, monthlyPayment: 789 },
  { id: 'CH006', borrowerId: 'u3', borrowerName: 'Jacob Sithole', amount: 3000, purpose: 'Emergency household fund', term: 3, interestRate: 10, status: 'approved', appliedDate: '2026-04-14', amountPaid: 0, monthlyPayment: 1030 },
]

export const SEED_PAYMENTS: Payment[] = [
  { id: 'PAY001', loanId: 'CH001', amount: 1375, date: '2026-01-15', status: 'completed' },
  { id: 'PAY002', loanId: 'CH001', amount: 1375, date: '2026-02-15', status: 'completed' },
  { id: 'PAY003', loanId: 'CH001', amount: 1375, date: '2026-03-15', status: 'completed' },
  { id: 'PAY004', loanId: 'CH001', amount: 1375, date: '2026-04-15', status: 'pending' },
  { id: 'PAY005', loanId: 'CH002', amount: 958, date: '2025-01-05', status: 'completed' },
  { id: 'PAY006', loanId: 'CH005', amount: 789, date: '2026-02-10', status: 'completed' },
  { id: 'PAY007', loanId: 'CH005', amount: 789, date: '2026-03-10', status: 'failed' },
]

/* ------------------------------------------------------------------ */
/*  Marketing content — pivoted from SEF's "women" framing to          */
/*  "men and families". Stats, timeline, testimonials, partners, etc.  */
/* ------------------------------------------------------------------ */

export interface ImpactStat {
  value: string
  label: string
}

export const IMPACT_STATS: ImpactStat[] = [
  { value: '1,284,507', label: 'life-changing loans disbursed since our founding' },
  { value: '97%', label: 'of loans go to men supporting families' },
  { value: '62,418', label: 'households working toward financial independence' },
]

export interface HolisticPillar {
  title: string
  body: string
  image: string
}

export const HOLISTIC_PILLARS: Omit<HolisticPillar, 'image'>[] = [
  {
    title: 'Savings & discipline',
    body:
      'Our savings programme helps each client set a realistic household goal, automate contributions, and track progress month by month — so credit becomes a step up, not a cycle.',
  },
  {
    title: 'Financial & business education',
    body:
      'We teach the fundamentals a breadwinner needs: budgeting for a family, reading a bank statement, pricing a product, and separating household money from trading cash.',
  },
  {
    title: 'Family empowerment',
    body:
      'Through our FATHERS partnership we run short courses on parenting, conflict-free household finance, and healthy relationships — reducing vulnerability for the whole family.',
  },
]

export interface Pillar {
  title: string
  body: string
}

export const LANDING_PILLARS: Pillar[] = [
  {
    title: 'Quick decisions, fair pricing',
    body:
      'Apply online for a short-term loan. We use clear interest tiers based on how soon you repay — so you know exactly what you owe before you sign.',
  },
  {
    title: 'Built for real life',
    body:
      'School fees, medical bills, work transport, stock for the family business, or bridging a rough month — our loans are sized for everyday needs with transparent fees.',
  },
  {
    title: 'Support that answers',
    body:
      'A local team walks every client through affordability, repayment, and hardship plans. We lend with respect — no jargon, no surprises in the fine print.',
  },
]

export interface TimelineItem {
  year: string
  title: string
  body: string
}

export const TIMELINE: TimelineItem[] = [
  {
    year: '2019',
    title: 'Chelete begins',
    body:
      'Founders Ngcebo Lindokuhle Zungu and Sibusiso Ndlovu disburse their first two loans — R 2,500 in total — to two fathers trying to restock a family spaza shop in Alexandra.',
  },
  {
    year: '2021',
    title: 'Fathers Credit Programme (FCP) launches',
    body:
      'The FCP is designed specifically for unemployed and underemployed fathers who want to build a small enterprise. Applicants do not need an existing business to join.',
  },
  {
    year: '2022',
    title: 'FATHERS partnership',
    body:
      'Chelete partners with the FATHERS (Financial, Accountable, Trusted Husbands, Earning, Responsible, Supportive) training initiative — combining microcredit with a 12-month curriculum on fatherhood, healthy finances, and household conflict.',
  },
  {
    year: '2023',
    title: 'First SMME recognition',
    body:
      'Chelete receives a Gauteng Enterprise Propeller award for responsible lending into township economies.',
  },
  {
    year: '2024',
    title: 'Financial self-sufficiency',
    body:
      'While outreach and positive impact have always come first, we reached full operational self-sufficiency from repayments and fees — not donor funding.',
  },
  {
    year: 'Today',
    title: 'Expanding across South Africa',
    body:
      'Chelete continues to open branches in Gauteng, Mpumalanga and Limpopo, innovating with new products for families in rural and peri-urban communities.',
  },
]

export interface ClientStory {
  name: string
  location: string
  loan: string
  purpose: string
  quote: string
}

export const CLIENT_STORIES: ClientStory[] = [
  {
    name: 'Sipho Dlamini',
    location: 'Tembisa, Gauteng',
    loan: 'R 15,000',
    purpose: 'Family spaza shop — stock and cold-room',
    quote:
      "My wife and I run the shop together, but the loan meant we could stock chicken and cold drinks for the first time. Two of our four children are back in the local school because of the profits.",
  },
  {
    name: 'Brian Nkosi',
    location: 'Soshanguve, Gauteng',
    loan: 'R 8,000',
    purpose: 'School fees and uniforms',
    quote:
      "Chelete asked the right questions — what I earn, what I owe, what my family needs. My son is in Grade 10. I couldn't keep him out because of fees. Now I pay the instalment and still buy groceries.",
  },
  {
    name: 'Jacob Sithole',
    location: 'Mamelodi East, Gauteng',
    loan: 'R 12,000',
    purpose: 'Vehicle repair for transport business',
    quote:
      "My bakkie is my income. When the gearbox went, I had nothing in reserve. The loan came through in two days and I was back on the road feeding my family by the end of the week.",
  },
  {
    name: 'Lucky Mabaso',
    location: 'KwaMhlanga, Mpumalanga',
    loan: 'R 5,000',
    purpose: 'Emergency medical expenses',
    quote:
      "My father-in-law was hospitalised. Chelete didn't make me feel small for asking. They explained the same-day interest, I repaid in six days, and we closed the account clean.",
  },
  {
    name: 'Daniel Khumalo',
    location: 'Tzaneen, Limpopo',
    loan: 'R 20,000',
    purpose: 'Family farm — irrigation pump',
    quote:
      "I took Chelete's financial-education class before I borrowed. I learned to write down every Rand. The pump doubled my tomato yield and my two boys are learning the trade.",
  },
  {
    name: 'Peter Molefe',
    location: 'Vosloorus, Gauteng',
    loan: 'R 7,500',
    purpose: 'Work tools — tiling business',
    quote:
      "I tile bathrooms and kitchens on contract. Chelete replaced my stolen tools. Three months later I hired my younger brother and we're doing two jobs a week.",
  },
]

export interface TeamMember {
  name: string
  role: string
  note: string
  initials: string
}

export const TEAM: TeamMember[] = [
  {
    name: 'Ngcebo Lindokuhle Zungu',
    role: 'Chief Executive Officer & Director',
    note: 'Sets lending appetite, partnerships, and conduct standards for the business. Father of three.',
    initials: 'NLZ',
  },
  {
    name: 'Sibusiso Ndlovu',
    role: 'Co-Founder / Head of Credit',
    note: 'Leads underwriting models, approval policies, and portfolio-risk reporting.',
    initials: 'SN',
  },
  {
    name: 'Mandla Khoza',
    role: 'Compliance & NCR reporting',
    note: 'Ensures filings, affordability rules, and fair-treatment plans are lived every day.',
    initials: 'MK',
  },
  {
    name: 'Thandiwe Mathebula',
    role: 'Client & Collections Lead',
    note: 'Supports borrowers through repayment plans, hardship reviews, and coaching sessions.',
    initials: 'TM',
  },
  {
    name: 'Lerato Baloyi',
    role: 'Head of Training (FATHERS)',
    note: 'Delivers the financial-education and fatherhood curriculum in partnership with local NPOs.',
    initials: 'LB',
  },
  {
    name: 'Kagiso Mahlangu',
    role: 'Operations & Branches',
    note: 'Runs day-to-day operations across Gauteng, Mpumalanga, and Limpopo branches.',
    initials: 'KM',
  },
]

export interface Partner {
  name: string
  kind: string
  body: string
}

export const PARTNERS: Partner[] = [
  {
    name: 'FATHERS Initiative',
    kind: 'Training & curriculum',
    body:
      'A 12-month programme covering fatherhood, household finance, and conflict-free money conversations — co-delivered with every group loan.',
  },
  {
    name: 'National Credit Regulator (NCR)',
    kind: 'Industry body',
    body:
      'All lending complies with the National Credit Act. We submit monthly affordability and conduct reports as a registered credit provider.',
  },
  {
    name: 'Gauteng Enterprise Propeller',
    kind: 'Government — SMME support',
    body:
      'Referral partner for township micro-enterprises needing both a loan and business-development support.',
  },
  {
    name: 'South African Post Office',
    kind: 'Savings infrastructure',
    body:
      'Clients can open a low-cost Post Office Savings Account and move a fixed share of monthly profit directly from repayments into savings.',
  },
  {
    name: 'SAICA Enterprise Development',
    kind: 'Skills & mentorship',
    body:
      'Provides volunteer accountants to mentor our clients in bookkeeping and tax compliance for small businesses.',
  },
  {
    name: 'Community Chest',
    kind: 'Donor & advocacy',
    body:
      'Funds our hardship bursary pool, which tops up repayments for clients hit by retrenchment, illness, or bereavement.',
  },
]

export interface AnnualReport {
  year: string
  title: string
  body: string
}

export const ANNUAL_REPORTS: AnnualReport[] = [
  {
    year: '2025',
    title: 'Chelete Integrated Annual Report 2025',
    body: 'Portfolio growth, branch expansion into Mpumalanga, and our first independent social-impact audit.',
  },
  {
    year: '2024',
    title: 'Annual Report 2024',
    body: 'Achieving operational self-sufficiency, the first FATHERS cohort graduations, and 54,000+ active households.',
  },
  {
    year: '2023',
    title: 'Annual Report 2023',
    body: 'The Gauteng Enterprise Propeller award, a new risk-scoring model, and lessons from a post-Covid economy.',
  },
  {
    year: '2022',
    title: 'Annual Report 2022',
    body: 'Launching the FATHERS partnership and reaching R 100 million disbursed across the portfolio.',
  },
  {
    year: '2021',
    title: 'Annual Report 2021',
    body: 'The Fathers Credit Programme (FCP) pilot — early evidence that group accountability reduces arrears.',
  },
  {
    year: '2020',
    title: 'Annual Report 2020',
    body: 'Adapting to Covid-19 lockdowns: payment holidays, hardship reviews, and a leaner cost base.',
  },
]

export interface FaqItem {
  q: string
  a: string
}

export const FAQS: FaqItem[] = [
  {
    q: 'Who can apply for a Chelete loan?',
    a:
      'Any South African adult with verifiable income — salaried, self-employed, informal trader, or family-business owner. We lend to men and women alike; our mission focus is on men supporting families, but access is never denied on the basis of gender.',
  },
  {
    q: 'What sizes and terms do you offer?',
    a:
      'Microloans typically range from R 1,000 to R 100,000, repayable over 1 to 24 months. The interest tier depends on how quickly you repay in full — see our Loan products page for the full table.',
  },
  {
    q: 'What do I need to apply?',
    a:
      'A valid SA ID or passport, 3 months of bank statements, proof of residence, and (if salaried) your most recent payslip. For business loans we also review 3 months of trading records.',
  },
  {
    q: 'How fast is payout?',
    a:
      'Simple, fully-documented applications are often reviewed within 24 hours and paid out the same banking day after sign-off. Business loans requiring a site visit may take 3–5 working days.',
  },
  {
    q: 'What if I cannot pay on time?',
    a:
      'Call us as early as you can. Our collections team builds a hardship plan with you — extended term, reduced instalments, or a short payment holiday — before your credit record is affected.',
  },
]

export function fmtCurrency(n: number) {
  return `R ${n.toLocaleString('en-ZA', { minimumFractionDigits: 2 })}`
}
