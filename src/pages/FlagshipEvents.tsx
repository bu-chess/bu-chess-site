import { useCallback, useState, type ReactNode } from 'react';
import { CalendarDays } from 'lucide-react';
import PageMotion, { PageItem } from '../components/PageMotion';
import PageHeader from '../components/PageHeader';
import {
  EventPhotoButton,
  EventPhotoLightbox,
  EventPhotoSlideshow,
  type EventPhoto
} from '../components/EventPhoto';
import PartnerCta from '../components/PartnerCta';
import { eventMedia, pageShell, richText } from '../lib/ui';

type PhotoAssets = Record<string, string>;

type NamedPhoto = { fileName: string; photo: EventPhoto };

function createEventPhotos(assets: PhotoAssets, eventName: string): NamedPhoto[] {
  const paths = Object.keys(assets).sort((left, right) =>
    left.localeCompare(right, undefined, { numeric: true })
  );
  // Skip "photo (1).jpg"-style duplicates of a file that's already there
  const duplicateCopy = / \(\d+\)(\.[^.]+)$/;
  const uniquePaths = paths.filter((path) => {
    const original = path.replace(duplicateCopy, '$1');
    return original === path || !(original in assets);
  });

  if (uniquePaths.length === 0) {
    throw new Error(`No photos found for the ${eventName} flagship event.`);
  }

  return uniquePaths.map((path, index) => ({
    fileName: path.split('/').pop() ?? path,
    photo: { src: assets[path], alt: `${eventName} photo ${index + 1}` }
  }));
}

function findPhoto(photos: NamedPhoto[], num: number, eventName: string) {
  const match = photos.find(({ fileName }) => new RegExp(`-img-${num}\\.[^.]+$`).test(fileName));

  if (!match) {
    throw new Error(`The ${eventName} photo number ${num} ("-img-${num}") was not found.`);
  }
  return match.photo;
}

type EventFolder = {
  assets: PhotoAssets;
  main: number;
  highlights: [number, number];
};

const quizBowlFolder: EventFolder = {
  assets: import.meta.glob<string>(
    '../assets/images/pages/flagship-events/quizbowl/*.{jpg,jpeg,png,webp,jfif}',
    { eager: true, import: 'default' }
  ),
  main: 1,
  highlights: [2, 4]
};

const miridbidanFolder: EventFolder = {
  assets: import.meta.glob<string>(
    '../assets/images/pages/flagship-events/quimica-miridbidan/*.{jpg,jpeg,png,webp,jfif}',
    { eager: true, import: 'default' }
  ),
  main: 1,
  highlights: [4, 5]
};

const chemistryWeekFolder: EventFolder = {
  assets: import.meta.glob<string>(
    '../assets/images/pages/flagship-events/chemistry-week/*.{jpg,jpeg,png,webp,jfif}',
    { eager: true, import: 'default' }
  ),
  main: 1,
  highlights: [4, 5]
};

type FlagshipEvent = {
  id: string;
  title: string;
  activities: string[];
  description: ReactNode;
  schedule: string;
  /** Main photo first */
  slides: EventPhoto[];
  highlights: [EventPhoto, EventPhoto];
};

function buildEvent(
  details: Omit<FlagshipEvent, 'slides' | 'highlights'>,
  folder: EventFolder
): FlagshipEvent {
  const photos = createEventPhotos(folder.assets, details.title);
  const main = findPhoto(photos, folder.main, details.title);

  return {
    ...details,
    slides: [main, ...photos.map(({ photo }) => photo).filter((photo) => photo !== main)],
    highlights: [
      findPhoto(photos, folder.highlights[0], details.title),
      findPhoto(photos, folder.highlights[1], details.title)
    ]
  };
}

// ─── Page content ──────────────────────────────────────────────────────────────
// Items marked TODO are placeholders.
// Descriptions can mix in bold: write them as JSX, e.g. <>… <strong>bold</strong> …</> (see richText).

const events: FlagshipEvent[] = [
  buildEvent(
    {
      id: 'quiz-bowl',
      title: 'BS Chemistry Quiz Bowl',
      activities: ['Critical Point'],
      // TODO: replace placeholder description and schedule
      description:
        'BU CheSS organizes the BS Chemistry Quiz Bowl, open to all BS Chemistry students of Bicol University, to showcase their chemistry knowledge and identify representatives for PACSiklaban, the annual inter-collegiate chemistry quiz bee organized by the Philippine Association of Chemistry Students, Inc. (PACS, Inc.), covering the five foundational disciplines of chemistry.',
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
        'An annual BU CheSS event that celebrates Chemistry through fun activities and games while fostering camaraderie, strengthening relationships, and promoting enthusiasm among BS Chemistry students across year levels.',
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
        'Chemistry Week is BU CheSS’ annual flagship event that celebrates the chemical sciences through academic, scientific, and recreational activities. It provides a platform for BS Chemistry students to showcase their knowledge, creativity, innovation, and critical thinking while fostering camaraderie and appreciation for the field of chemistry.',
      schedule: 'Add month / semester'
    },
    chemistryWeekFolder
  )
];

// ───────────────────────────────────────────────────────────────────────────────

export default function FlagshipEvents() {
  const [selectedPhoto, setSelectedPhoto] = useState<EventPhoto | null>(null);
  const closePhoto = useCallback(() => setSelectedPhoto(null), []);

  return (
    <PageMotion>
      <section className={pageShell}>
        <PageHeader
          eyebrow="Bicol University Chemical Science Society"
          title="Flagship Events"
          description={
            <>
              The signature activities of the{' '}
              <strong>Bicol University Chemical Science Society</strong>, held for the advancement
              of chemical sciences.
            </>
          }
        />

        {/* Side by side on desktop with photos alternating sides; stacked below lg */}
        <div className="mt-10 space-y-14 sm:mt-14 sm:space-y-20">
          {events.map((event, index) => {
            const photosOnRight = index % 2 === 1;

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

                {/* On desktop the text aligns to the same side as its photos */}
                <PageItem className={`min-w-0 ${photosOnRight ? 'lg:order-1 lg:text-right' : ''}`}>
                  <h2
                    id={`${event.id}-title`}
                    className="text-[1.75rem] font-bold leading-tight text-[#ead9ec] sm:text-4xl xl:text-5xl"
                  >
                    {event.title}
                  </h2>
                  {/* Scrolls sideways below lg (like `horizontalScrollStrip`), wraps from lg up */}
                  <ul
                    aria-label={`${event.title} activities`}
                    className={`-mx-4 mt-3 flex gap-x-2 overflow-x-auto overscroll-x-contain px-4 font-monda text-sm tracking-wide text-[#c68de5] [mask-image:linear-gradient(to_right,transparent,#000_1rem,#000_calc(100%-1rem),transparent)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:-mx-6 sm:px-6 lg:mx-0 lg:flex-wrap lg:gap-y-1 lg:overflow-visible lg:px-0 lg:[mask-image:none] ${
                      photosOnRight ? 'lg:justify-end' : ''
                    }`}
                  >
                    {event.activities.map((activity, activityIndex) => (
                      <li
                        key={activity}
                        className="flex shrink-0 items-center gap-x-2 whitespace-nowrap"
                      >
                        {activityIndex > 0 && <span aria-hidden>·</span>}
                        {activity}
                      </li>
                    ))}
                  </ul>
                  <p className={`mt-4 text-[15px] leading-relaxed text-[#efe3f0]/80 sm:text-lg ${richText}`}>
                    {event.description}
                  </p>
                  <p
                    className={`mt-4 flex items-center gap-2 font-monda text-sm text-[#efe3f0]/60 ${
                      photosOnRight ? 'lg:justify-end' : ''
                    }`}
                  >
                    <CalendarDays className="h-4 w-4 text-[#c68de5]" aria-hidden />
                    {event.schedule}
                  </p>
                </PageItem>
              </article>
            );
          })}
        </div>

        <PartnerCta className="mt-14 sm:mt-20" />
      </section>

      <EventPhotoLightbox photo={selectedPhoto} onClose={closePhoto} />
    </PageMotion>
  );
}
