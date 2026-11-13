import { Link } from 'react-router-dom'
import logo from '../assets/images/bu-chess-logo.png'
import PageMotion, { PageItem } from '../components/PageMotion'

const ctaLinkBase =
  'inline-flex items-center justify-center rounded-full bg-[#ad63cf] font-bold text-[#f8eafa] shadow-lg shadow-purple-950/30 ' +
  'transition hover:bg-[#bd75dc] focus:outline-none focus:ring-2 focus:ring-[#dba4eb] focus:ring-offset-2 focus:ring-offset-[#0c0618]'

// Sizes are viewport-relative (clamped): on phones they scale with the screen width between a minimum
// and a maximum, and on desktop they keep the Canva mockup's proportions at any width.
// clamp(min, preferred, max) — the `vw` value in the middle is what scales; 1vw = 1% of the screen width.
const ctaSize =
  'w-full max-w-[17rem] whitespace-nowrap px-6 py-3 text-[clamp(0.9375rem,4vw,1.0625rem)] ' +
  'sm:max-w-none ' +
  'sm:w-64 sm:py-2 sm:text-base lg:w-[clamp(15rem,17.5vw,22rem)] lg:py-2 lg:text-[clamp(1rem,1.15vw,1.25rem)]'

export default function Home() {
  return (
    <PageMotion>
      {/* Vertical padding clears the fixed navbar; the larger bottom padding lifts the hero slightly above center */}
      <section className="relative isolate flex min-h-dvh w-full items-center overflow-hidden pb-24 pt-28 text-white sm:pt-36 lg:pb-48">
        {/* Horizontal inset matches the navbar so the logo lines up with its left edge */}
        <div className="relative z-10 mx-auto w-full max-w-[1920px] px-7 sm:px-10">
          {/* Organization identity: stacked on small screens, side by side on large */}
          <div className="flex flex-col items-center gap-6 text-center lg:flex-row lg:gap-[clamp(1.5rem,2vw,2.75rem)] lg:text-left">
            {/* Logo */}
            <PageItem className="shrink-0">
              <img
                src={logo}
                alt="Bicol University Chemical Science Society logo"
                className="h-[clamp(8.5rem,42vw,11.5rem)] w-[clamp(8.5rem,42vw,11.5rem)] object-contain sm:h-48 sm:w-48 lg:h-[clamp(11rem,15vw,20rem)] lg:w-[clamp(11rem,15vw,20rem)]"
              />
            </PageItem>

            {/* Organization information + actions */}
            <div className="min-w-0">
              <PageItem>
                <p className="text-[clamp(1.0625rem,4.8vw,1.375rem)] font-bold leading-[1.1] tracking-tight sm:text-[2rem] lg:text-[clamp(2.125rem,2.7vw,3.75rem)]">
                  Bicol University
                </p>
              </PageItem>

              <PageItem>
                <h1 className="mt-1.5 text-balance text-[clamp(1.75rem,8.4vw,2.375rem)] font-extrabold leading-[1.05] tracking-tight text-[#ead9ec] sm:text-[2.5rem] lg:mt-0.5 lg:text-[clamp(2.25rem,2.8vw,4rem)]">
                  {/* Stacked over two lines on phones, one line on larger screens */}
                  <span className="block sm:inline">CHEMICAL</span> SCIENCE SOCIETY
                </h1>
              </PageItem>

              <PageItem>
                <p className="mt-3 whitespace-nowrap font-monda text-[clamp(0.75rem,4vw,1.125rem)] leading-snug text-[#efe3f0]/90 sm:mt-2 sm:whitespace-normal sm:text-balance sm:text-xl lg:text-[clamp(1.25rem,1.5vw,2rem)]">
                  for the advancement of chemical sciences
                </p>
              </PageItem>

              {/* Hero actions */}
              <PageItem className="mt-7 flex flex-col items-center gap-3 sm:mt-6 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-4 lg:mt-7 lg:justify-start lg:gap-[clamp(1rem,1.5vw,2rem)]">
                <Link to="/overview" className={`${ctaLinkBase} ${ctaSize}`}>
                  Organization Overview
                </Link>

                <Link to="/events" className={`${ctaLinkBase} ${ctaSize}`}>
                  Flagship Events
                </Link>
              </PageItem>
            </div>
          </div>
        </div>
      </section>
    </PageMotion>
  )
}
