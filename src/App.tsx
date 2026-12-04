import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, MotionConfig } from 'motion/react'

import Backdrop from './components/Backdrop'
import Navbar from './components/Navbar'
import ScrollBar from './components/ScrollBar'
import Home from './pages/Home'
import Pages from './pages/Pages'
import Partners from './pages/Partners'
import Contact from './pages/Contact'
import OrganizationOverview from './pages/OrganizationOverview'
import FlagshipEvents from './pages/FlagshipEvents'
import About from './pages/About'
import AnimalShelterEvent from './pages/AnimalShelterEvent'
import EducationalOutreachEvent from './pages/EducationalOutreachEvent'
import WebinarsSeminarsEvent from './pages/WebinarsSeminarsEvent'
import NotFound from './pages/NotFound'

export default function App() {
  const location = useLocation()

  return (
    <div className="relative min-h-dvh w-full">
      <Backdrop />
      <Navbar />
      <ScrollBar />

      <main className="relative w-full">
        {/* Honors the OS "reduce motion" setting; old page fades out, then the new one starts at the top */}
        <MotionConfig reducedMotion="user">
          <AnimatePresence mode="wait" onExitComplete={() => window.scrollTo(0, 0)}>
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<Home />} />
              <Route path="/pages" element={<Pages />} />
              {/* The Directory page was removed; old links and bookmarks go to the homepage instead of a 404 */}
              <Route path="/directory" element={<Navigate to="/" replace />} />
              <Route path="/about" element={<About />} />
              <Route path="/partners" element={<Partners />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/overview" element={<OrganizationOverview />} />
              <Route path="/events" element={<FlagshipEvents />} />
              <Route path="/events/animal-shelter-support" element={<AnimalShelterEvent />} />
              <Route path="/events/educational-outreach" element={<EducationalOutreachEvent />} />
              <Route path="/events/webinars-seminars" element={<WebinarsSeminarsEvent />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </AnimatePresence>
        </MotionConfig>
      </main>
    </div>
  )
}