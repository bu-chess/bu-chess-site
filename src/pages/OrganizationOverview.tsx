import { CalendarDays, Eye, GraduationCap, MapPin, Target } from 'lucide-react'
import { Link } from 'react-router-dom'
import BackLink from '../components/BackLink'
import PageMotion, { PageItem } from '../components/PageMotion'
import { glassCard, pageShell } from '../lib/ui'
import organizationLogo from '../assets/images/bu-chess-logo-white.png'
import animalShelterPhoto from '../assets/images/pages/organization-overview/animal-shelter-support/493309302_1263957109067446_3747202968112400697_n (1).jpg'
import outreachPhoto from '../assets/images/pages/organization-overview/educational-outreach-program/cabangan-elementary-school/79e84010-b02d-438a-9f56-3cd57c4b2599.jpg'
import seminarPhoto from '../assets/images/pages/organization-overview/educational-seminars/484510295_1226855222777635_106740579527946506_n.jpg'

// ─── Page content ──────────────────────────────────────────────────────────────
// Edit the text below to update the page. Items marked TODO are placeholders.

const intro = (
  <>
    The <strong className="font-bold text-[#ead9ec]">Bicol University Chemical Science Society</strong> is a
    department-based organization from the Bicol University College of Science. The organization promotes
    development in terms of social connection among Chemistry students, the community, and organizations
    within and outside the Bicol University.
  </>
)
const quickFacts = [
  { icon: CalendarDays, label: 'Founded', value: '2003' },
  { icon: GraduationCap, label: 'Institution', value: 'Bicol University' },
  {
    icon: MapPin,
    label: 'Address',
    value: 'Ground Floor, College of Science Building 3, Rizal St., Legazpi City, Albay',
    compactValue: true
  }
]

const missionVision = [
  {
    icon: Target,
    title: 'Mission',
    // TODO: replace with the official mission statement
    text: 'To promote excellence in chemical sciences within the university and the community by integrating scientific awareness, fusing students’ interests and capabilities with their intellectual expertise, and staying updated with the latest trends in the field of chemical sciences.'
  },
  {
    icon: Eye,
    title: 'Vision',
    // TODO: replace with the official vision statement
    text: ' Bicol University Chemical Science Society as the key enhancer in developing chemistry, academically and socially.'
  }
]

const eventHighlights = [
  {
    category: 'Community',
    image: animalShelterPhoto,
    imageAlt: 'BU CheSS students at an animal shelter support activity',
    title: 'Animal Shelter Support',
    description: 'Placeholder: Add what this activity involves, who it supports, and how members take part.',
    to: '/events/animal-shelter-support'
  },
  {
    category: 'Outreach',
    image: outreachPhoto,
    imageAlt: 'A BU CheSS student demonstrating a chemistry activity to a pupil',
    title: 'Educational Outreach Programs',
    description: 'Placeholder: Describe the outreach programs and what students experience.',
    to: '/events/educational-outreach'
  },
  {
    category: 'Learning',
    image: seminarPhoto,
    imageAlt: 'Chem Turo educational seminar poster',
    title: 'Educational Webinars & Seminars',
    description: 'Placeholder: Add the topics, speakers, and intended participants for these learning events.',
    to: '/events/webinars-seminars'
  }
]

// ───────────────────────────────────────────────────────────────────────────────

export default function OrganizationOverview() {
  return (
    <PageMotion>
      <section className={pageShell}>
        <header className="w-full">
          <PageItem className="flex items-center gap-2">
            <BackLink to="/" label="Back to Home" />
            <p className="font-monda text-xs uppercase tracking-[0.2em] text-[#c68de5] sm:text-base">
              Bicol University Chemical Science Society
            </p>
          </PageItem>

          <div className="mt-5 grid gap-6 sm:mt-6 sm:grid-cols-[minmax(0,11rem)_minmax(0,1fr)] sm:items-center sm:gap-8">
            <PageItem className="mx-auto w-36 sm:mx-0 sm:w-full">
              <img
                src={organizationLogo}
                alt="Bicol University Chemical Science Society logo"
                className="aspect-square w-full object-contain drop-shadow-[0_8px_24px_rgba(8,3,22,0.3)]"
              />
            </PageItem>

            <div>
              <PageItem>
                <h1 className="text-[clamp(1.75rem,8vw,2.25rem)] font-extrabold leading-[1.1] tracking-tight text-[#ead9ec] sm:text-5xl lg:text-6xl">
                  Organization Overview
                </h1>
              </PageItem>
              <PageItem>
                {/* Justified only from sm up: on narrow phones justification leaves wide gaps */}
                <p className="mt-4 text-[15px] leading-relaxed text-[#efe3f0]/80 sm:mt-5 sm:text-justify sm:text-xl">
                  {intro}
                </p>
              </PageItem>
            </div>
          </div>
        </header>

        {/* Event highlights */}
        <section className="mt-10 sm:mt-12" aria-labelledby="event-highlights-title">
          <div>
            <PageItem>
              <p className="font-monda text-[10px] uppercase tracking-[0.2em] text-[#c68de5] sm:text-xs">
                What we do
              </p>
            </PageItem>
            <PageItem>
              <h2 id="event-highlights-title" className="mt-1 text-2xl font-bold text-[#ead9ec] sm:text-3xl">
                Event Highlights
              </h2>
            </PageItem>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:mt-6 sm:gap-6 md:grid-cols-3">
            {eventHighlights.map(({ category, image, imageAlt, title, description, to }) => (
              <PageItem key={title} className="h-full">
                <Link
                  to={to}
                  className="group block h-full rounded-[24px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#dba4eb] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0c0618]"
                >
                  <article
                    className={`${glassCard} flex h-full flex-col overflow-hidden transition-colors group-hover:border-[#c68de5]/50 group-hover:bg-[#8f7ca0]/25`}
                  >
                    <div className="aspect-[16/9] overflow-hidden bg-[#27183f]">
                      <img src={image} alt={imageAlt} className="h-full w-full object-cover" />
                    </div>

                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      <h3 className="text-base font-bold leading-snug text-[#ead9ec] sm:text-lg">{title}</h3>
                      <span className="mt-2 self-start rounded-full border border-[#dba4eb]/30 bg-[#ad63cf]/20 px-2.5 py-1 font-monda text-[9px] uppercase tracking-wider text-[#ead9ec]">
                        {category}
                      </span>
                      <p className="mt-2 text-[13px] leading-relaxed text-[#efe3f0]/75 sm:text-sm">{description}</p>
                    </div>
                  </article>
                </Link>
              </PageItem>
            ))}
          </div>
        </section>

        {/* Organization details */}
        <section className="mt-12 sm:mt-16" aria-labelledby="organization-details-title">
          <div>
            <PageItem>
              <p className="font-monda text-[10px] uppercase tracking-[0.2em] text-[#c68de5] sm:text-xs">
                Who we are
              </p>
            </PageItem>
            <PageItem>
              <h2 id="organization-details-title" className="mt-1 text-2xl font-bold text-[#ead9ec] sm:text-3xl">
                About the Organization
              </h2>
            </PageItem>
          </div>

          {/* Quick facts */}
          <div className="mt-5 grid grid-cols-1 items-stretch gap-3 sm:mt-6 sm:gap-4 md:grid-cols-3">
            {quickFacts.map(({ icon: Icon, label, value, compactValue }) => (
              <PageItem key={label} className={`${glassCard} p-4 sm:p-6`}>
                <Icon className="h-6 w-6 text-[#c68de5]" aria-hidden />
                <p className="mt-3 font-monda text-xs uppercase tracking-wider sm:mt-4 sm:text-sm text-[#efe3f0]/60">{label}</p>
                <p
                  className={`mt-1 font-bold leading-snug text-[#ead9ec] ${compactValue ? 'text-base sm:text-lg' : 'text-lg sm:text-2xl'}`}
                >
                  {value}
                </p>
              </PageItem>
            ))}
          </div>

          {/* Mission & vision */}
          <div className="mt-3 grid gap-3 sm:mt-6 sm:gap-6 md:grid-cols-2">
            {missionVision.map(({ icon: Icon, title, text }) => (
              <PageItem key={title} className={`${glassCard} p-6 sm:p-8`}>
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-[#ad63cf]/25">
                    <Icon className="h-5 w-5 text-[#dba4eb]" aria-hidden />
                  </span>
                  <h3 className="text-xl font-bold text-[#ead9ec] sm:text-2xl">{title}</h3>
                </div>
                <p className="mt-4 text-justify text-lg leading-relaxed text-[#efe3f0]/80 sm:text-xl">{text}</p>
              </PageItem>
            ))}
          </div>
        </section>
      </section>
    </PageMotion>
  )
}
