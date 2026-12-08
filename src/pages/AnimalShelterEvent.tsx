import { useCallback, useState } from 'react';
import { CalendarDays, MapPin, Users } from 'lucide-react';
import { PageItem } from '../components/PageMotion';
import EventPageLayout from '../components/EventPageLayout';
import {
  EventPhotoButton,
  EventPhotoCarousel,
  EventPhotoLightbox,
  EventPhotoSlideshow,
  type EventPhoto
} from '../components/EventPhoto';
import { eventGalleryGrid, eventMedia, glassCard } from '../lib/ui';
import { useMediaQuery } from '../lib/useMediaQuery';
import shelterCover from '../assets/images/pages/organization-overview/animal-shelter-support/animal-shelter-support-img-1.jpg';

const shelterPhotos = Object.entries(
  import.meta.glob<string>(
    '../assets/images/pages/organization-overview/animal-shelter-support/*.jpg',
    { eager: true, import: 'default' }
  )
)
  .filter(([, src]) => src !== shelterCover)
  .sort(([left], [right]) => left.localeCompare(right, undefined, { numeric: true }))
  .map(([, src], index) => ({
    src,
    alt: `Animal shelter support event photo ${index + 1}`
  }));

const activityDetails = [
  { icon: CalendarDays, label: 'When', value: 'Add event date' },
  { icon: MapPin, label: 'Where', value: 'Add shelter or event location' },
  { icon: Users, label: 'Who', value: 'Add beneficiaries and participants' }
];

const activityHighlights = [
  'Add the supplies or donations provided.',
  'Add the number of volunteers and participating members.',
  'Add the shelter or community partner.'
];

const coverPhoto: EventPhoto = {
  src: shelterCover,
  alt: 'BU CheSS students at an animal shelter with donated supplies'
};

const slideshowPhotos = [coverPhoto, ...shelterPhotos];
const galleryPhotos = shelterPhotos.slice(0, 6);

export default function AnimalShelterEvent() {
  const [selectedPhoto, setSelectedPhoto] = useState<EventPhoto | null>(null);
  const closePhoto = useCallback(() => setSelectedPhoto(null), []);
  // Carousel from tablets up, single-photo slideshow on phones
  const isDesktop = useMediaQuery('(min-width: 768px)');

  return (
    <EventPageLayout
      title="Animal Shelter Support"
      description={
        <>
          Since 2023, <strong>BU CheSS</strong> has been implementing initiatives dedicated to
          promoting the welfare and protection of rescued animals by providing{' '}
          <strong> care, resources, and support </strong> to local animal shelters and their rescued
          animals.
        </>
      }
    >
      <PageItem className="mt-8 w-full">
        {isDesktop ? (
          <EventPhotoCarousel
            photos={slideshowPhotos}
            onOpen={setSelectedPhoto}
            ariaLabel="Animal shelter support photos"
            paused={Boolean(selectedPhoto)}
          />
        ) : (
          <EventPhotoSlideshow
            photos={slideshowPhotos}
            onOpen={setSelectedPhoto}
            ariaLabel="Animal shelter support photos"
            className={`${eventMedia.hero} w-full`}
            paused={Boolean(selectedPhoto)}
          />
        )}
      </PageItem>

      <div className="mt-6 grid gap-4 md:grid-cols-2 sm:gap-6">
        <PageItem className={`${glassCard} p-5 sm:p-7`}>
          <h2 className="text-xl font-bold text-[#ead9ec] sm:text-2xl">About this activity</h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#efe3f0]/80 sm:text-base">
            Placeholder: Describe the shelter visit, the support provided, and how members
            participated.
          </p>

          <dl className="mt-5 space-y-3 border-t border-white/10 pt-4">
            {activityDetails.map(({ icon: Icon, label, value }) => (
              <div key={label} className="grid grid-cols-[5.5rem_minmax(0,1fr)] items-start gap-3">
                <dt className="flex items-center gap-2 font-monda text-xs text-[#efe3f0]/55">
                  <Icon className="h-4 w-4 text-[#c68de5]" aria-hidden />
                  {label}
                </dt>
                <dd className="text-sm text-[#efe3f0]/80">{value}</dd>
              </div>
            ))}
          </dl>
        </PageItem>

        <PageItem className={`${glassCard} p-5 sm:p-7`}>
          <h2 className="text-xl font-bold text-[#ead9ec] sm:text-2xl">Highlights</h2>
          <ul className="mt-4 space-y-3 text-[15px] leading-relaxed text-[#efe3f0]/80 sm:text-base">
            {activityHighlights.map((highlight) => (
              <li key={highlight} className="flex gap-3">
                <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#c68de5]" />
                {highlight}
              </li>
            ))}
          </ul>
        </PageItem>
      </div>

      <section className="mt-10 sm:mt-12" aria-labelledby="shelter-gallery-title">
        <PageItem>
          <h2 id="shelter-gallery-title" className="text-2xl font-bold text-[#ead9ec] sm:text-3xl">
            Gallery
          </h2>
        </PageItem>
        <PageItem>
          <p className="mt-2 text-sm text-[#efe3f0]/65">Select a photo to enlarge it.</p>
        </PageItem>

        <div className={`mt-5 ${eventGalleryGrid}`}>
          {galleryPhotos.map((photo) => (
            <PageItem key={photo.src} className="min-w-0">
              <EventPhotoButton
                photo={photo}
                onOpen={setSelectedPhoto}
                frameClassName={eventMedia.tile}
              />
            </PageItem>
          ))}
        </div>
      </section>

      <EventPhotoLightbox photo={selectedPhoto} onClose={closePhoto} />
    </EventPageLayout>
  );
}
