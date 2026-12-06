import { useCallback, useState } from 'react'
import { CalendarDays } from 'lucide-react'
import PageMotion, { PageItem } from '../components/PageMotion'
import PageHeader from '../components/PageHeader'
import {
  EventPhotoButton,
  EventPhotoLightbox,
  EventPhotoSlideshow,
  type EventPhoto
} from '../components/EventPhoto'
import { eventMedia, glassCard, pageShell, PARTNER_FORM_URL } from '../lib/ui'

// ─── Photos ────────────────────────────────────────────────────────────────────
// Every photo in an event's folder is picked up automatically (jpg / jpeg / png / webp / jfif).
// To change which photo leads the slideshow or which two sit under it, edit the file-name
// prefixes (the long number at the start of the file name) in `events` below.

type PhotoAssets = Record<string, string>

type NamedPhoto = { fileName: string; photo: EventPhoto }

/**
 * Turns a folder's photos into slideshow-ready photos: sorted by file name, with
 * downloaded duplicates like "photo (1).jpg" skipped when "photo.jpg" is also there.
 */
function createEventPhotos(assets: PhotoAssets, eventName: string): NamedPhoto[] {
  const paths = Object.keys(assets).sort((left, right) => left.localeCompare(right))
  const duplicateCopy = / \(\d+\)(\.[^.]+)$/
  const uniquePaths = paths.filter((path) => {
    const original = path.replace(duplicateCopy, '$1')
    return original === path || !(original in assets)
  })

  if (uniquePaths.length === 0) {
    throw new Error(`No photos found for the ${eventName} flagship event.`)
  }

  return uniquePaths.map((path, index) => ({
    fileName: path.split('/').pop() ?? path,
    photo: { src: assets[path], alt: `${eventName} photo ${index + 1}` }
  }))
}

/** Finds the photo whose file name starts with `prefix`; fails loudly if it was renamed or removed. */
function findPhoto(photos: NamedPhoto[], prefix: string, eventName: string) {
  const match = photos.find(({ fileName }) => fileName.startsWith(prefix))

  if (!match) {
    throw new Error(`The ${eventName} photo starting with "${prefix}" was not found.`)
  }
  return match.photo
}

type EventFolder = {
  assets: PhotoAssets
  /** Leads the slideshow */
  main: string
  /** The two smaller photos under the slideshow */
  highlights: [string, string]
}

const quizBowlFolder: EventFolder = {
  assets: import.meta.glob<string>(
    '../assets/images/pages/flagship-events/quizbowl/*.{jpg,jpeg,png,webp,jfif}',
    { eager: true, import: 'default' }
  ),
  main: '916193509',
  highlights: ['605270862', '927759064']
}

const miridbidanFolder: EventFolder = {
  assets: import.meta.glob<string>(
    '../assets/images/pages/flagship-events/quimica-miridbidan/*.{jpg,jpeg,png,webp,jfif}',
    { eager: true, import: 'default' }
  ),
  main: '494197829',
  highlights: ['799561587', '809361345']
}

const chemistryWeekFolder: EventFolder = {
  assets: import.meta.glob<string>(
    '../assets/images/pages/flagship-events/chemistry-week/*.{jpg,jpeg,png,webp,jfif}',
    { eager: true, import: 'default' }
  ),
  main: '497000903',
  highlights: ['495839495', '495965290']
}

type FlagshipEvent = {
  id: string
  title: string
  /** Activities held under this event, shown under the title */
  activities: string[]
  description: string
  schedule: string
  /** Slideshow photos, main photo first */
  slides: EventPhoto[]
  highlights: [EventPhoto, EventPhoto]
}

function buildEvent(
  details: Omit<FlagshipEvent, 'slides' | 'highlights'>,
  folder: EventFolder
): FlagshipEvent {
  const photos = createEventPhotos(folder.assets, details.title)
  const main = findPhoto(photos, folder.main, details.title)

  return {
    ...details,
    slides: [main, ...photos.map(({ photo }) => photo).filter((photo) => photo !== main)],
    highlights: [
      findPhoto(photos, folder.highlights[0], details.title),
      findPhoto(photos, folder.highlights[1], details.title)
    ]
  }
}

// ─── Page content ──────────────────────────────────────────────────────────────
// Edit the list below to update the page. Items marked TODO are placeholders.

const events: FlagshipEvent[] = [
  buildEvent(
    {
      id: 'quiz-bowl',
      title: 'BS Chemistry Quiz Bowl',
      activities: ['Critical Point'],
      // TODO: replace placeholder description and schedule
      description:
        'Short description of the quiz bowl: who competes, how it works, and what participants can expect.',
      schedule: 'Add month / semester'
    },
    quizBowlFolder
  ),
  buildEvent(
    {
      id: 'miridbidan',
      title: 'Miridbidan sa Quimica',
      activities: ['Kumustahan sa Quimica', 'Paradox of the Pawns'],
      // TODO: replace placeholder description and schedule
      description:
        'Short description of this event: what it is, who it is for, and what participants can expect.',
      schedule: 'Add month / semester'
    },
    miridbidanFolder
  ),
  buildEvent(
    {
      id: 'chemistry-week',
      title: 'Chemistry Week',
      activities: ['Elemental Awakening', 'Titration Cup', 'Quimica Night', 'The Reaping Day'],
      // TODO: replace placeholder description and schedule
      description:
        'Short description of Chemistry Week: the activities held across the week and who takes part.',
      schedule: 'Add month / semester'
    },
    chemistryWeekFolder
  )
]

// ───────────────────────────────────────────────────────────────────────────────

export default function FlagshipEvents() {
  const [selectedPhoto, setSelectedPhoto] = useState<EventPhoto | null>(null)
  const closePhoto = useCallback(() => setSelectedPhoto(null), [])

  return (
    <PageMotion>
      <section className={pageShell}>
        <PageHeader
          eyebrow="What we do"
          back={{ to: '/', label: 'Back to Home' }}
          title="Flagship Events"
          description="The signature activities of the Bicol University Chemical Science Society, held for the advancement of chemical sciences."
        />

        {/* Events: photos and details side by side on desktop (alternating sides),
            stacked photos-then-details on phones and tablets */}
        <div className="mt-10 space-y-14 sm:mt-14 sm:space-y-20">
          {events.map((event, index) => {
            const photosOnRight = index % 2 === 1

            return (
              <article
                key={event.id}
                aria-labelledby={`${event.id}-title`}
                className={`grid items-center gap-6 lg:gap-14 ${
                  photosOnRight
                    ? 'lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]'
                    : 'lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]'
                }`}
              >
                {/* Photos: slideshow of every photo from the event, plus two highlights */}
                <PageItem className={`min-w-0 ${photosOnRight ? 'lg:order-2' : ''}`}>
                  <EventPhotoSlideshow
                    photos={event.slides}
                    onOpen={setSelectedPhoto}
                    ariaLabel={`${event.title} photos`}
                    className={`${eventMedia.hero} w-full`}
                    paused={Boolean(selectedPhoto)}
                  />
                  <div className="mt-3 grid grid-cols-2 gap-3 sm:mt-4 sm:gap-4">
                    {event.highlights.map((photo) => (
                      <EventPhotoButton
                        key={photo.src}
                        photo={photo}
                        onOpen={setSelectedPhoto}
                        frameClassName={eventMedia.hero}
                      />
                    ))}
                  </div>
                </PageItem>

                {/* Details */}
                <PageItem className={`min-w-0 ${photosOnRight ? 'lg:order-1' : ''}`}>
                  <h2
                    id={`${event.id}-title`}
                    className="text-[1.75rem] font-bold leading-tight text-[#ead9ec] sm:text-4xl xl:text-5xl"
                  >
                    {event.title}
                  </h2>
                  <p className="mt-3 font-monda text-sm tracking-wide text-[#c68de5]">
                    {event.activities.join(' · ')}
                  </p>
                  <p className="mt-4 text-[15px] leading-relaxed text-[#efe3f0]/80 sm:text-lg">
                    {event.description}
                  </p>
                  <p className="mt-4 flex items-center gap-2 font-monda text-sm text-[#efe3f0]/60">
                    <CalendarDays className="h-4 w-4 text-[#c68de5]" aria-hidden />
                    {event.schedule}
                  </p>
                </PageItem>
              </article>
            )
          })}
        </div>

        {/* Call to action */}
        <PageItem className={`${glassCard} mt-14 flex flex-col items-start gap-5 p-6 sm:mt-20 sm:flex-row sm:items-center sm:justify-between sm:p-8`}>
          <div>
            <h2 className="text-xl font-bold text-[#ead9ec] sm:text-2xl">Want to be part of our next event?</h2>
            <p className="mt-2 text-[#efe3f0]/80">Join us as a sponsor, partner, or collaborator.</p>
          </div>
          <a
            href={PARTNER_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full shrink-0 rounded-full bg-[#ad63cf] px-7 py-3 text-center sm:w-auto sm:py-2.5 font-bold text-[#f8eafa] shadow-lg shadow-purple-950/30 transition hover:bg-[#bd75dc] focus:outline-none focus:ring-2 focus:ring-[#dba4eb] focus:ring-offset-2 focus:ring-offset-[#0c0618]"
          >
            Partner with us
          </a>
        </PageItem>
      </section>

      <EventPhotoLightbox photo={selectedPhoto} onClose={closePhoto} />
    </PageMotion>
  )
}
